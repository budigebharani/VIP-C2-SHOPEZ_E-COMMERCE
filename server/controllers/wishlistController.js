import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';
import asyncHandler from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';

// @desc    Get current user's wishlist
// @route   GET /api/v1/wishlist
// @access  Private
export const getWishlist = asyncHandler(async (req, res, next) => {
  let wishlist = await Wishlist.findOne({ user: req.user.id }).populate({
    path: 'products',
    select: 'name price discountPrice images stock brand ratings numReviews',
  });

  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user.id, products: [] });
  }

  res.status(200).json({
    success: true,
    wishlist,
  });
});

// @desc    Toggle product in wishlist (adds if not present, removes if present)
// @route   POST /api/v1/wishlist/toggle
// @access  Private
export const toggleWishlist = asyncHandler(async (req, res, next) => {
  const { productId } = req.body;

  if (!productId) {
    return next(new ErrorResponse('Please specify a product ID to toggle', 400));
  }

  const product = await Product.findById(productId);
  if (!product) {
    return next(new ErrorResponse(`Product not found with ID of ${productId}`, 404));
  }

  let wishlist = await Wishlist.findOne({ user: req.user.id });
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user.id, products: [] });
  }

  const alreadyAdded = wishlist.products.includes(productId);

  if (alreadyAdded) {
    // Remove product (pull)
    wishlist.products = wishlist.products.filter((id) => id.toString() !== productId);
  } else {
    // Add product (push)
    wishlist.products.push(productId);
  }

  await wishlist.save();

  const populatedWishlist = await wishlist.populate({
    path: 'products',
    select: 'name price discountPrice images stock brand ratings numReviews',
  });

  res.status(200).json({
    success: true,
    message: alreadyAdded ? 'Product removed from wishlist' : 'Product added to wishlist',
    wishlist: populatedWishlist,
  });
});
