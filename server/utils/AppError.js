/**
 * An expected, client-facing error. Its message is safe to send to the
 * client as-is — use it for validation failures, not-found, duplicates, etc.
 * Anything thrown that is NOT an AppError is treated as unexpected and the
 * central error handler sends a generic message instead of leaking it.
 */
class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.isAppError = true;
  }
}

module.exports = AppError;
