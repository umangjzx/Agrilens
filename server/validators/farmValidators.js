const { body } = require('express-validator');

const SOIL_TYPES = ['Alluvial', 'Black', 'Red', 'Laterite', 'Sandy', 'Clay', 'Loamy'];
const IRRIGATION_TYPES = ['Drip', 'Sprinkler', 'Flood', 'Rain-fed', 'Manual'];

const createFarmRules = [
  body('name').trim().notEmpty().withMessage('Farm name is required.'),
  body('location').trim().notEmpty().withMessage('Location is required.'),
  body('sizeAcres').isFloat({ gt: 0 }).withMessage('Farm size must be a positive number.'),
  body('primaryCrop').trim().notEmpty().withMessage('Primary crop is required.'),
  body('soilType').optional().isIn(SOIL_TYPES).withMessage('Invalid soil type.'),
  body('irrigationType').optional().isIn(IRRIGATION_TYPES).withMessage('Invalid irrigation type.'),
];

const updateFarmRules = [
  body('name').optional().trim().notEmpty().withMessage('Farm name cannot be empty.'),
  body('location').optional().trim().notEmpty().withMessage('Location cannot be empty.'),
  body('sizeAcres').optional().isFloat({ gt: 0 }).withMessage('Farm size must be a positive number.'),
  body('soilType').optional().isIn(SOIL_TYPES).withMessage('Invalid soil type.'),
  body('irrigationType').optional().isIn(IRRIGATION_TYPES).withMessage('Invalid irrigation type.'),
];

module.exports = { createFarmRules, updateFarmRules };
