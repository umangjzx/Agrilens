const express = require('express');
const { updateProfile, changePassword } = require('../controllers/settingsController');
const { requireAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { changePasswordRules } = require('../validators/settingsValidators');

const router = express.Router();
router.use(requireAuth);
router.put('/profile', updateProfile);
router.put('/password', changePasswordRules, validate, changePassword);

module.exports = router;
