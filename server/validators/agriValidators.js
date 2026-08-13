const { body } = require('express-validator');

const cropRules = [
  body('n').isFloat({ min: 0 }).withMessage('Nitrogen (n) must be a non-negative number.'),
  body('p').isFloat({ min: 0 }).withMessage('Phosphorus (p) must be a non-negative number.'),
  body('k').isFloat({ min: 0 }).withMessage('Potassium (k) must be a non-negative number.'),
  body('temperature').isFloat({ min: -10, max: 60 }).withMessage('Temperature must be between -10 and 60.'),
  body('humidity').isFloat({ min: 0, max: 100 }).withMessage('Humidity must be between 0 and 100.'),
  body('ph').isFloat({ min: 0, max: 14 }).withMessage('Soil pH must be between 0 and 14.'),
  body('rainfall').isFloat({ min: 0 }).withMessage('Rainfall must be a non-negative number.'),
];

const soilRules = [
  body('n').optional().isFloat({ min: 0 }).withMessage('Nitrogen (n) must be a non-negative number.'),
  body('p').optional().isFloat({ min: 0 }).withMessage('Phosphorus (p) must be a non-negative number.'),
  body('k').optional().isFloat({ min: 0 }).withMessage('Potassium (k) must be a non-negative number.'),
  body('ph').optional().isFloat({ min: 0, max: 14 }).withMessage('Soil pH must be between 0 and 14.'),
  body('moisture').optional().isFloat({ min: 0, max: 100 }).withMessage('Moisture must be between 0 and 100.'),
  body('temperature').optional().isFloat({ min: -10, max: 60 }).withMessage('Temperature must be between -10 and 60.'),
  body('organicCarbon').optional().isFloat({ min: 0 }).withMessage('Organic carbon must be a non-negative number.'),
];

const irrigationRules = [
  body('crop').trim().notEmpty().withMessage('Crop is required.'),
  body('soilMoisture').optional().isFloat({ min: 0, max: 100 }).withMessage('Soil moisture must be between 0 and 100.'),
  body('temperature').optional().isFloat({ min: -10, max: 60 }).withMessage('Temperature must be between -10 and 60.'),
  body('humidity').optional().isFloat({ min: 0, max: 100 }).withMessage('Humidity must be between 0 and 100.'),
  body('rainfallForecastMm').optional().isFloat({ min: 0 }).withMessage('Rainfall forecast must be a non-negative number.'),
  body('farmAreaAcres').optional().isFloat({ gt: 0 }).withMessage('Farm area must be a positive number.'),
];

const yieldRules = [
  body('crop').trim().notEmpty().withMessage('Crop is required.'),
  body('farmSizeAcres').optional().isFloat({ gt: 0 }).withMessage('Farm size must be a positive number.'),
  body('rainfallMm').optional().isFloat({ min: 0 }).withMessage('Rainfall must be a non-negative number.'),
  body('temperature').optional().isFloat({ min: -10, max: 60 }).withMessage('Temperature must be between -10 and 60.'),
  body('fertilizerUsageKgPerAcre').optional().isFloat({ min: 0 }).withMessage('Fertilizer usage must be a non-negative number.'),
];

module.exports = { cropRules, soilRules, irrigationRules, yieldRules };
