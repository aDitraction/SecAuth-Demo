const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Otp = require('../models/Otp');
const config = require('../config');
const { generateOtp, sendEmailOtp, sendSmsOtp } = require('../services/otpService');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
};

// POST /api/otp/send-email
const sendEmailOtpCode = async (req, res, next) => {
  try {
    const { email, mfaToken } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Delete any existing OTP for this identifier
    await Otp.deleteMany({ identifier: email.toLowerCase(), type: 'email' });

    const otp = generateOtp();
    await Otp.create({
      identifier: email.toLowerCase(),
      otp,
      type: 'email',
      userId: user._id,
      expiresAt: new Date(Date.now() + config.otpExpiryMinutes * 60 * 1000),
    });

    sendEmailOtp(email, otp);

    res.json({ message: 'OTP sent to your email. Check the server console.' });
  } catch (error) {
    next(error);
  }
};

// POST /api/otp/verify-email
const verifyEmailOtp = async (req, res, next) => {
  try {
    const { email, otp, mfaToken } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required.' });
    }

    const record = await Otp.findOne({
      identifier: email.toLowerCase(),
      type: 'email',
    });

    if (!record) {
      return res.status(400).json({ message: 'No OTP found. Please request a new one.' });
    }

    if (new Date() > record.expiresAt) {
      await Otp.deleteOne({ _id: record._id });
      return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
    }

    if (record.otp !== otp) {
      return res.status(401).json({ message: 'Invalid OTP.' });
    }

    // OTP verified — clean up
    await Otp.deleteOne({ _id: record._id });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.lastLogin = new Date();
    user.loginHistory.push({
      method: 'email_otp',
      ipAddress: req.ip || 'unknown',
      userAgent: req.headers['user-agent'] || 'unknown',
      success: true,
    });
    await user.save();

    const token = generateToken(user);

    res.json({
      message: 'Email OTP verified successfully!',
      token,
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/otp/send-phone
const sendPhoneOtpCode = async (req, res, next) => {
  try {
    const { phoneNumber, mfaToken } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({ message: 'Phone number is required.' });
    }

    // Try to find user with this phone number, or use mfaToken
    let user;
    if (mfaToken) {
      try {
        const decoded = jwt.verify(mfaToken, config.jwtSecret);
        user = await User.findById(decoded.id);
      } catch (e) {
        // Ignore — try phone lookup
      }
    }
    if (!user) {
      user = await User.findOne({ phoneNumber });
    }
    if (!user) {
      return res.status(404).json({ message: 'No account found with this phone number.' });
    }

    // Delete existing OTPs
    await Otp.deleteMany({ identifier: phoneNumber, type: 'sms' });

    const otp = generateOtp();
    await Otp.create({
      identifier: phoneNumber,
      otp,
      type: 'sms',
      userId: user._id,
      expiresAt: new Date(Date.now() + config.otpExpiryMinutes * 60 * 1000),
    });

    sendSmsOtp(phoneNumber, otp);

    res.json({ message: 'OTP sent to your phone. Check the server console.' });
  } catch (error) {
    next(error);
  }
};

// POST /api/otp/verify-phone
const verifyPhoneOtp = async (req, res, next) => {
  try {
    const { phoneNumber, otp } = req.body;

    if (!phoneNumber || !otp) {
      return res.status(400).json({ message: 'Phone number and OTP are required.' });
    }

    const record = await Otp.findOne({
      identifier: phoneNumber,
      type: 'sms',
    });

    if (!record) {
      return res.status(400).json({ message: 'No OTP found. Please request a new one.' });
    }

    if (new Date() > record.expiresAt) {
      await Otp.deleteOne({ _id: record._id });
      return res.status(400).json({ message: 'OTP has expired.' });
    }

    if (record.otp !== otp) {
      return res.status(401).json({ message: 'Invalid OTP.' });
    }

    await Otp.deleteOne({ _id: record._id });

    const user = await User.findById(record.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.lastLogin = new Date();
    user.loginHistory.push({
      method: 'sms_otp',
      ipAddress: req.ip || 'unknown',
      userAgent: req.headers['user-agent'] || 'unknown',
      success: true,
    });
    await user.save();

    const token = generateToken(user);

    res.json({
      message: 'Phone OTP verified successfully!',
      token,
      user: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { sendEmailOtpCode, verifyEmailOtp, sendPhoneOtpCode, verifyPhoneOtp };
