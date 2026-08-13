const express = require('express');
const { createFarm, getFarms, getFarmById, updateFarm, deleteFarm } = require('../controllers/farmController');
const { requireAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createFarmRules, updateFarmRules } = require('../validators/farmValidators');

const router = express.Router();
router.use(requireAuth);
router.route('/').get(getFarms).post(createFarmRules, validate, createFarm);
router.route('/:id').get(getFarmById).put(updateFarmRules, validate, updateFarm).delete(deleteFarm);

module.exports = router;
