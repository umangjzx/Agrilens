const rateLimit = require('express-rate-limit');

/**
 * Limits login/register attempts per IP to slow down brute-force and
 * credential-stuffing attempts. Successful requests still count toward the
 * limit — this is intentionally strict for an auth endpoint.
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts. Please try again in a few minutes.' },
});

module.exports = { authLimiter };
