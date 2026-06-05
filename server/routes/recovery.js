const express = require('express');
const router = express.Router();
const { generate, verifyCode } = require('../controllers/recoveryController');
const auth = require('../middleware/auth');

router.post('/generate', auth, generate);
router.post('/verify', verifyCode);

module.exports = router;
