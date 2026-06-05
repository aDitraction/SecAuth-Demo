const User = require('../models/User');

// GET /api/user/profile
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({ user: user.toSafeObject() });
  } catch (error) {
    next(error);
  }
};

// PUT /api/user/profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, phoneNumber } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (name) user.name = name;
    if (phoneNumber !== undefined) user.phoneNumber = phoneNumber;

    await user.save();
    res.json({ message: 'Profile updated.', user: user.toSafeObject() });
  } catch (error) {
    next(error);
  }
};

// GET /api/user/activity
const getActivity = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({
      loginHistory: user.loginHistory.slice(-20).reverse(),
      lastLogin: user.lastLogin,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/user/mfa-settings — Toggle email/sms OTP
const updateMfaSettings = async (req, res, next) => {
  try {
    const { isEmailOtpEnabled, isSmsOtpEnabled, phoneNumber } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (isEmailOtpEnabled !== undefined) user.isEmailOtpEnabled = isEmailOtpEnabled;
    if (isSmsOtpEnabled !== undefined) {
      if (isSmsOtpEnabled && !user.phoneNumber && !phoneNumber) {
        return res.status(400).json({ message: 'Phone number is required to enable SMS OTP.' });
      }
      user.isSmsOtpEnabled = isSmsOtpEnabled;
    }
    if (phoneNumber !== undefined) user.phoneNumber = phoneNumber;

    user.calculateSecurityScore();
    await user.save();

    res.json({ message: 'MFA settings updated.', user: user.toSafeObject() });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile, getActivity, updateMfaSettings };
