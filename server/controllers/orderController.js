import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import asyncHandler from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';

// @desc    Place a new order from cart
// @route   POST /api/v1/orders
// @access  Private
export const createOrder = asyncHandler(async (req, res, next) => {
  const { shippingAddress, paymentMethod } = req.body;

  // Validate shipping address fields
  if (
    !shippingAddress ||
    !shippingAddress.fullName ||
    !shippingAddress.phone ||
    !shippingAddress.addressLine ||
    !shippingAddress.city ||
    !shippingAddress.state ||
    !shippingAddress.pincode
  ) {
    return next(new ErrorResponse('Please provide a complete delivery address', 400));
  }

  if (!paymentMethod) {
    return next(new ErrorResponse('Please select a payment method', 400));
  }

  // Get user's cart
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    return next(new ErrorResponse('Your cart is empty. Add items before placing an order.', 400));
  }

  // Build order items from cart and calculate prices
  let itemsPrice = 0;
  const orderItems = [];

  for (const item of cart.items) {
    const product = item.product;

    if (!product) {
      return next(new ErrorResponse('A product in your cart is no longer available', 400));
    }

    // Check stock availability
    if (product.stock < item.quantity) {
      return next(
        new ErrorResponse(`Insufficient stock for "${product.name}". Only ${product.stock} left.`, 400)
      );
    }

    const unitPrice = product.discountPrice && product.discountPrice < product.price
      ? product.discountPrice
      : product.price;

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images && product.images.length > 0 ? product.images[0].url : '',
      price: unitPrice,
      quantity: item.quantity,
    });

    itemsPrice += unitPrice * item.quantity;

    // Deduct stock
    product.stock -= item.quantity;
    await product.save();
  }

  // Calculate price breakdown
  const taxPrice = parseFloat((itemsPrice * 0.08).toFixed(2)); // 8% tax
  const shippingPrice = itemsPrice > 500 ? 0 : 40; // Free shipping over ₹500
  const totalPrice = parseFloat((itemsPrice + taxPrice + shippingPrice).toFixed(2));

  // Set payment status based on method
  const paymentStatus = paymentMethod === 'COD' ? 'Pending' : 'Paid';

  // Create order
  const order = await Order.create({
    user: req.user.id,
    orderItems,
    shippingAddress,
    paymentMethod,
    paymentStatus,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    orderStatus: 'Processing',
  });

  // Clear the user's cart after order is placed
  cart.items = [];
  await cart.save();

  res.status(201).json({
    success: true,
    message: 'Order placed successfully!',
    order,
  });
});

// @desc    Get logged-in user's orders
// @route   GET /api/v1/orders/my
// @access  Private
export const getMyOrders = asyncHandler(async (req, res, next) => {
  const orders = await Order.find({ user: req.user.id }).sort('-createdAt');

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  });
});

// @desc    Get single order by ID
// @route   GET /api/v1/orders/:id
// @access  Private
export const getOrderById = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  // Ensure user owns this order
  if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to view this order', 403));
  }

  res.status(200).json({
    success: true,
    order,
  });
});
