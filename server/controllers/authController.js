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

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const user = new User({
      name,
      email: email.toLowerCase(),
      passwordHash: password, // Will be hashed by pre-save hook
    });

    await user.save();

    const token = generateToken(user);

    res.status(201).json({
      message: 'Registration successful!',
      token,
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      // Log failed attempt
      user.loginHistory.push({
        method: 'password',
        ipAddress: req.ip || 'unknown',
        userAgent: req.headers['user-agent'] || 'unknown',
        success: false,
      });
      await user.save();
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Check if any MFA method is enabled
    const mfaMethods = [];
    if (user.isMfaEnabled) mfaMethods.push('totp');
    if (user.isEmailOtpEnabled) mfaMethods.push('email_otp');
    if (user.isSmsOtpEnabled) mfaMethods.push('sms_otp');
    if (user.recoveryCodes.length > 0) mfaMethods.push('recovery');

    if (mfaMethods.length > 0) {
      // Generate a temporary token for MFA verification
      const mfaToken = jwt.sign(
        { id: user._id, email: user.email, mfaPending: true },
        config.jwtSecret,
        { expiresIn: '10m' }
      );

      return res.json({
        requiresMfa: true,
        mfaMethods,
        mfaToken,
        message: 'Please complete MFA verification.',
      });
    }

    // No MFA — issue full token
    user.lastLogin = new Date();
    user.loginHistory.push({
      method: 'password',
      ipAddress: req.ip || 'unknown',
      userAgent: req.headers['user-agent'] || 'unknown',
      success: true,
    });
    await user.save();

    const token = generateToken(user);

    res.json({
      message: 'Login successful!',
      token,
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/logout
const logout = async (req, res) => {
  res.json({ message: 'Logged out successfully.' });
};

module.exports = { register, login, logout };
