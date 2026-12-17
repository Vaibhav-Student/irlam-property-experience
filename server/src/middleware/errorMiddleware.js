const { DeliveryError } = require('../utils/email');
/** 404 handler for unknown API routes. */
function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

/** Central error handler — always returns clean JSON. */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Server error';

  // Mongoose validation errors -> 400 with the first message.
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors || {})
      .map((e) => e.message)
      .join(', ');
  }
  // Mongoose bad ObjectId -> 400.
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }
  // Mongo duplicate key (e.g. unique email/slug) -> 409.
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || 'value';
    message = field === "slotKey" || err.keyPattern?.slotKey ? require("../modules/bookings/availability").conflict : `A record with this ${field} already exists`;
  }
  // Multer upload errors -> 400.
  if (err.name === 'MulterError') {
    statusCode = 400;
    message = `Upload error: ${err.message}`;
  }
  // JWT errors -> 401.
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Not authorised, token invalid or expired';
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && !(err instanceof DeliveryError) ? 'Server error. Please try again.' : message,
  });
}

module.exports = { notFound, errorHandler };
