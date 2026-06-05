const express = require('express');
const router = express.Router();
const { setup, verify, disable, validate } = require('../controllers/mfaController');
const auth = require('../middleware/auth');

// Protected routes (require JWT)
router.post('/setup', auth, setup);
router.post('/verify', auth, verify);
router.post('/disable', auth, disable);

// Login flow route (uses mfaToken, not JWT)
router.post('/validate', validate);

module.exports = router;
