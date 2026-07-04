import ErrorResponse from '../utils/errorResponse.js';

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log full error trace to console for development troubleshooting
  console.error(err.stack.red);

  // Mongoose Bad ObjectId CastError (e.g., /api/v1/products/invalid_id)
  if (err.name === 'CastError') {
    const message = `Resource not found with database ID of ${err.value}`;
    error = new ErrorResponse(message, 404);
  }

  // Mongoose Duplicate Key Code 11000 (e.g., double registering an email)
  if (err.code === 11000) {
    const message = 'Duplicate field value entered in database';
    error = new ErrorResponse(message, 400);
  }

  // Mongoose Schema Validation Errors (e.g., blank required fields)
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((val) => val.message).join(', ');
    error = new ErrorResponse(message, 400);
  }

  // Fallback to Express internal status codes or 500 Server Error
  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Internal Server Error',
  });
};

export default errorHandler;
