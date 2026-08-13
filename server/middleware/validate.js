const { validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

/**
 * Runs after an express-validator rule chain. Collapses all field errors
 * into a single readable message and raises it as an AppError(400,...) so
 * it flows through the normal central error handler.
 */
function validate(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  const message = errors.array().map((e) => e.msg).join(' ');
  next(new AppError(400, message));
}

module.exports = validate;
