const crypto = require('crypto');
const config = require('../config');

const generateOtp = () => {
  return crypto.randomInt(100000, 999999).toString();
};

const sendEmailOtp = (email, otp) => {
  console.log(`\n${'='.repeat(55)}`);
  console.log(`📧 EMAIL OTP to: ${email}`);
  console.log(`🔑 Your verification code is: ${otp}`);
  console.log(`⏰ Expires in ${config.otpExpiryMinutes} minutes`);
  console.log(`${'='.repeat(55)}\n`);
};

const sendSmsOtp = (phone, otp) => {
  console.log(`\n${'='.repeat(55)}`);
  console.log(`📱 SMS OTP to: ${phone}`);
  console.log(`🔑 Your verification code is: ${otp}`);
  console.log(`⏰ Expires in ${config.otpExpiryMinutes} minutes`);
  console.log(`${'='.repeat(55)}\n`);
};

module.exports = { generateOtp, sendEmailOtp, sendSmsOtp };
