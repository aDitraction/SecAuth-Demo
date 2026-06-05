const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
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

// POST /api/mfa/setup — Generate TOTP secret + QR code (protected)
const setup = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const secret = speakeasy.generateSecret({
      name: `SecureAuth Demo (${user.email})`,
      issuer: 'SecureAuth Demo',
    });

    // Temporarily store the secret — not yet confirmed
    user.totpSecret = secret.base32;
    await user.save();

    // Generate QR code as data URL
    const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url);

    res.json({
      message: 'TOTP setup initiated. Scan the QR code with your authenticator app.',
      secret: secret.base32,
      qrCode: qrCodeUrl,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/mfa/verify — Verify TOTP and enable MFA (protected)
const verify = async (req, res, next) => {
  try {
    const { token: totpToken } = req.body;

    if (!totpToken) {
      return res.status(400).json({ message: 'Authenticator code is required.' });
    }

    const user = await User.findById(req.user.id);
    if (!user || !user.totpSecret) {
      return res.status(400).json({ message: 'TOTP not set up. Please run setup first.' });
    }

    const verified = speakeasy.totp.verify({
      secret: user.totpSecret,
      encoding: 'base32',
      token: totpToken,
      window: 2, // Allow 2 time-step window for clock drift
    });

    if (!verified) {
      return res.status(401).json({ message: 'Invalid authenticator code. Please try again.' });
    }

    user.isMfaEnabled = true;
    user.calculateSecurityScore();
    await user.save();

    res.json({
      message: 'Authenticator app enabled successfully!',
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/mfa/disable — Disable TOTP MFA (protected)
const disable = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.totpSecret = '';
    user.isMfaEnabled = false;
    user.calculateSecurityScore();
    await user.save();

    res.json({
      message: 'Authenticator app disabled.',
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/mfa/validate — Validate TOTP during login (uses mfaToken)
const validate = async (req, res, next) => {
  try {
    const { mfaToken, token: totpToken } = req.body;

    if (!mfaToken || !totpToken) {
      return res.status(400).json({ message: 'MFA token and authenticator code are required.' });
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
    if (!user || !user.totpSecret) {
      return res.status(400).json({ message: 'TOTP not configured for this account.' });
    }

    const verified = speakeasy.totp.verify({
      secret: user.totpSecret,
      encoding: 'base32',
      token: totpToken,
      window: 2,
    });

    if (!verified) {
      user.loginHistory.push({
        method: 'totp',
        ipAddress: req.ip || 'unknown',
        userAgent: req.headers['user-agent'] || 'unknown',
        success: false,
      });
      await user.save();
      return res.status(401).json({ message: 'Invalid authenticator code.' });
    }

    user.lastLogin = new Date();
    user.loginHistory.push({
      method: 'totp',
      ipAddress: req.ip || 'unknown',
      userAgent: req.headers['user-agent'] || 'unknown',
      success: true,
    });
    await user.save();

    const token = generateToken(user);

    res.json({
      message: 'MFA verification successful!',
      token,
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { setup, verify, disable, validate };
