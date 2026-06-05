const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
};

// POST /api/recovery/generate — Generate 10 recovery codes (protected)
const generate = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Generate 10 random recovery codes
    const codes = [];
    for (let i = 0; i < 10; i++) {
      const code = crypto.randomBytes(4).toString('hex').toUpperCase();
      // Format as XXXX-XXXX for readability
      codes.push(`${code.slice(0, 4)}-${code.slice(4)}`);
    }

    // Store hashed versions
    const hashedCodes = codes.map(code =>
      crypto.createHash('sha256').update(code).digest('hex')
    );

    user.recoveryCodes = hashedCodes;
    user.usedRecoveryCodes = [];
    user.calculateSecurityScore();
    await user.save();

    console.log(`\n${'='.repeat(55)}`);
    console.log(`🔐 RECOVERY CODES generated for: ${user.email}`);
    codes.forEach((code, i) => console.log(`   ${i + 1}. ${code}`));
    console.log(`${'='.repeat(55)}\n`);

    res.json({
      message: 'Recovery codes generated. Save these securely — they will only be shown once!',
      codes,
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/recovery/verify — Use a recovery code during login
const verifyCode = async (req, res, next) => {
  try {
    const { mfaToken, code } = req.body;

    if (!mfaToken || !code) {
      return res.status(400).json({ message: 'MFA token and recovery code are required.' });
    }

    let decoded;
    try {
      decoded = jwt.verify(mfaToken, config.jwtSecret);
    } catch (e) {
      return res.status(401).json({ message: 'MFA session expired. Please login again.' });
    }

    if (!decoded.mfaPending) {
      return res.status(400).json({ message: 'Invalid MFA session.' });
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Hash the submitted code and check against stored hashes
    const hashedCode = crypto.createHash('sha256').update(code.toUpperCase()).digest('hex');
    const codeIndex = user.recoveryCodes.indexOf(hashedCode);

    if (codeIndex === -1) {
      user.loginHistory.push({
        method: 'recovery',
        ipAddress: req.ip || 'unknown',
        userAgent: req.headers['user-agent'] || 'unknown',
        success: false,
      });
      await user.save();
      return res.status(401).json({ message: 'Invalid recovery code.' });
    }

    // Move code from active to used
    user.recoveryCodes.splice(codeIndex, 1);
    user.usedRecoveryCodes.push(hashedCode);
    user.lastLogin = new Date();
    user.loginHistory.push({
      method: 'recovery',
      ipAddress: req.ip || 'unknown',
      userAgent: req.headers['user-agent'] || 'unknown',
      success: true,
    });
    user.calculateSecurityScore();
    await user.save();

    const token = generateToken(user);

    res.json({
      message: 'Recovery code accepted!',
      token,
      user: user.toSafeObject(),
      remainingCodes: user.recoveryCodes.length,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { generate, verifyCode };
