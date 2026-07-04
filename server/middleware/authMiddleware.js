import jwt from 'jsonwebtoken';
import asyncHandler from './asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';
import User from '../models/User.js';

// Route Protection Middleware: Decrypts JWT and loads user state
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Retrieve token from request cookies (highest security) or Auth header
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Validate token existence
  if (!token) {
    return next(new ErrorResponse('Not authorized to access this resource', 401));
  }

  try {
    // Verify token cryptographic signature
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch corresponding user details and inject into request
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return next(new ErrorResponse('User matching this credentials not found', 404));
    }

    next();
  } catch (error) {
    return next(new ErrorResponse('Session expired or token invalid. Please log in again', 401));
  }
});

// Role Authorization Middleware: Restricts access by user role
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new ErrorResponse(
          `User role '${req.user?.role || 'guest'}' is not authorized to access this route`,
          403
        )
      );
    }
    next();
  };
};
