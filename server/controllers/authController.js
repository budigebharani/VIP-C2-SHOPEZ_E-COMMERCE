import crypto from 'crypto';
import User from '../models/User.js';
import asyncHandler from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';

// Helper Function: Create JWT token, pack into secure cookie, and respond
const sendTokenResponse = (user, statusCode, res) => {
  const token = user.getSignedJwtToken();

  const cookieOptions = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true, // Prevents Javascript client-side read access (shields against XSS)
    secure: process.env.NODE_ENV === 'production', // Only sends via HTTPS in production
    sameSite: 'lax',
  };

  // Strip password hash from returned user object for safety
  const userResponse = user.toObject();
  delete userResponse.password;

  res
    .status(statusCode)
    .cookie('token', token, cookieOptions)
    .json({
      success: true,
      token,
      user: userResponse,
    });
};

// @desc    Register a new customer account
// @route   POST /api/v1/auth/register
// @access  Public
export const register = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  // Validate inputs
  if (!name || !email || !password) {
    return next(new ErrorResponse('Please provide a name, email, and password', 400));
  }

  // Check if account already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new ErrorResponse('An account with this email address already exists', 400));
  }

  // Create User in database (auto-verified for local development)
  const user = await User.create({
    name,
    email,
    password,
    isVerified: true, // Auto-verified in dev mode (no email service configured)
  });

  console.log(`\n--- ✅ New user registered: ${email} (auto-verified) ---\n`.green.bold);

  // Immediately sign the user in after registration
  sendTokenResponse(user, 201, res);
});

// @desc    Verify email verification token
// @route   GET /api/v1/auth/verify/:token
// @access  Public
export const verifyEmail = asyncHandler(async (req, res, next) => {
  const { token } = req.params;

  const user = await User.findOne({ verificationToken: token });

  if (!user) {
    return next(new ErrorResponse('Verification token is invalid or has expired', 400));
  }

  // Update user verification status
  user.isVerified = true;
  user.verificationToken = undefined; // Clear token after verification
  await user.save();

  res.status(200).send(`
    <html>
      <body style="font-family: sans-serif; text-align: center; padding-top: 50px; background: #f8fafc;">
        <div style="background: white; display: inline-block; padding: 40px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
          <h2 style="color: #10b981;">Email Verified Successfully!</h2>
          <p style="color: #64748b;">Your ShopEZ account is now active. You can close this window and proceed to login.</p>
        </div>
      </body>
    </html>
  `);
});

// @desc    Authenticate credentials and sign session
// @route   POST /api/v1/auth/login
// @access  Public
export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Validate inputs
  if (!email || !password) {
    return next(new ErrorResponse('Please provide both email and password', 400));
  }

  // Find user in database, explicitly selecting the password hash
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new ErrorResponse('Invalid email or password', 401));
  }

  // Note: Email verification check removed for local dev (users are auto-verified on register)

  // Match password hashes
  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    return next(new ErrorResponse('Invalid email or password', 401));
  }

  sendTokenResponse(user, 200, res);
});

// @desc    Clear active session cookie
// @route   POST /api/v1/auth/logout
// @access  Private
export const logout = asyncHandler(async (req, res, next) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 10 * 1000), // set to expire immediately
    httpOnly: true,
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

// @desc    Get currently authenticated user details
// @route   GET /api/v1/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({
    success: true,
    user,
  });
});
