require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/secureauth_demo',
  jwtSecret: process.env.JWT_SECRET || 'secureauth_demo_secret_key_dev_only',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  otpExpiryMinutes: parseInt(process.env.OTP_EXPIRY_MINUTES) || 5,
  bcryptRounds: 12,
};
