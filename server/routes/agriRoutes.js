const express = require('express');
const {
  cropRecommendationHandler, soilAnalysisHandler, irrigationHandler,
  yieldPredictionHandler, weatherHandler, marketHandler, schemesHandler,
} = require('../controllers/agriController');
const { optionalAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { cropRules, soilRules, irrigationRules, yieldRules } = require('../validators/agriValidators');

const router = express.Router();
router.post('/crop-recommendation', cropRules, validate, cropRecommendationHandler);
router.post('/soil-analysis', optionalAuth, soilRules, validate, soilAnalysisHandler);
router.post('/irrigation', irrigationRules, validate, irrigationHandler);
router.post('/yield-prediction', yieldRules, validate, yieldPredictionHandler);
router.get('/weather', weatherHandler);
router.get('/market', marketHandler);
router.get('/schemes', schemesHandler);

module.exports = router;
