const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getActivity, updateMfaSettings } = require('../controllers/userController');
const auth = require('../middleware/auth');

router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.get('/activity', auth, getActivity);
router.put('/mfa-settings', auth, updateMfaSettings);

module.exports = router;
