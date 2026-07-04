import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import asyncHandler from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';

// @desc    Get current user's cart details
// @route   GET /api/v1/cart
// @access  Private
export const getCart = asyncHandler(async (req, res, next) => {
  // Find or create cart for user
  let cart = await Cart.findOne({ user: req.user.id }).populate({
    path: 'items.product',
    select: 'name price discountPrice images stock brand',
  });

  if (!cart) {
    cart = await Cart.create({ user: req.user.id, items: [] });
  }

  res.status(200).json({
    success: true,
    cart,
  });
});

// @desc    Add product to cart or increment quantity
// @route   POST /api/v1/cart/add
// @access  Private
export const addToCart = asyncHandler(async (req, res, next) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return next(new ErrorResponse('Please specify a product ID to add', 400));
  }

  // Verify product exists and is in stock
  const product = await Product.findById(productId);
  if (!product) {
    return next(new ErrorResponse(`Product not found with ID of ${productId}`, 404));
  }

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) {
    cart = await Cart.create({ user: req.user.id, items: [] });
  }

  // Check if item is already in the cart
  const itemIndex = cart.items.findIndex((item) => item.product.toString() === productId);

  if (itemIndex > -1) {
    // Item exists, verify stock before incrementing
    const newQty = cart.items[itemIndex].quantity + quantity;
    if (newQty > product.stock) {
      return next(
        new ErrorResponse(
          `Cannot add quantity. Only ${product.stock} items available in stock.`,
          400
        )
      );
    }
    cart.items[itemIndex].quantity = newQty;
  } else {
    // New item, verify stock first
    if (quantity > product.stock) {
      return next(
        new ErrorResponse(
          `Cannot add quantity. Only ${product.stock} items available in stock.`,
          400
        )
      );
    }
    cart.items.push({ product: productId, quantity });
  }

  await cart.save();

  // Populate product details for client response
  const populatedCart = await cart.populate({
    path: 'items.product',
    select: 'name price discountPrice images stock brand',
  });

  res.status(200).json({
    success: true,
    cart: populatedCart,
  });
});

// @desc    Update quantity of specific product in cart
// @route   PUT /api/v1/cart/update
// @access  Private
export const updateCartQuantity = asyncHandler(async (req, res, next) => {
  const { productId, quantity } = req.body;

  if (!productId || quantity === undefined) {
    return next(new ErrorResponse('Please specify both product ID and target quantity', 400));
  }

  if (quantity < 1) {
    return next(new ErrorResponse('Quantity must be at least 1', 400));
  }

  const product = await Product.findById(productId);
  if (!product) {
    return next(new ErrorResponse(`Product not found with ID of ${productId}`, 404));
  }

  if (quantity > product.stock) {
    return next(
      new ErrorResponse(
        `Cannot update quantity. Only ${product.stock} items available in stock.`,
        400
      )
    );
  }

  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) {
    return next(new ErrorResponse('Cart not found for this user', 404));
  }

  const itemIndex = cart.items.findIndex((item) => item.product.toString() === productId);
  if (itemIndex === -1) {
    return next(new ErrorResponse('Item not found in your cart', 404));
  }

  cart.items[itemIndex].quantity = quantity;
  await cart.save();

  const populatedCart = await cart.populate({
    path: 'items.product',
    select: 'name price discountPrice images stock brand',
  });

  res.status(200).json({
    success: true,
    cart: populatedCart,
  });
});

// @desc    Remove product from cart
// @route   DELETE /api/v1/cart/remove/:productId
// @access  Private
export const removeFromCart = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;

  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) {
    return next(new ErrorResponse('Cart not found for this user', 404));
  }

  cart.items = cart.items.filter((item) => item.product.toString() !== productId);
  await cart.save();

  const populatedCart = await cart.populate({
    path: 'items.product',
    select: 'name price discountPrice images stock brand',
  });

  res.status(200).json({
    success: true,
    cart: populatedCart,
  });
});

// @desc    Empty user's cart
// @route   DELETE /api/v1/cart/clear
// @access  Private
export const clearCart = asyncHandler(async (req, res, next) => {
  const cart = await Cart.findOne({ user: req.user.id });
  if (cart) {
    cart.items = [];
    await cart.save();
  }

  res.status(200).json({
    success: true,
    message: 'Cart cleared successfully',
    cart,
  });
});
