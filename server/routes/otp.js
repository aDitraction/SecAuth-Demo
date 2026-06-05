const express = require('express');
const router = express.Router();
const { sendEmailOtpCode, verifyEmailOtp, sendPhoneOtpCode, verifyPhoneOtp } = require('../controllers/otpController');

router.post('/send-email', sendEmailOtpCode);
router.post('/verify-email', verifyEmailOtp);
router.post('/send-phone', sendPhoneOtpCode);
router.post('/verify-phone', verifyPhoneOtp);

module.exports = router;
