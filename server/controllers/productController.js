import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Subcategory from '../models/Subcategory.js';
import asyncHandler from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';

// @desc    Retrieve all products with advanced features (Search, Filter, Sort, Pagination)
// @route   GET /api/v1/products
// @access  Public
export const getProducts = asyncHandler(async (req, res, next) => {
  let query;
  const reqQuery = { ...req.query };

  // Exclude non-database matching query fields
  const removeFields = ['select', 'sort', 'page', 'limit', 'search'];
  removeFields.forEach((param) => delete reqQuery[param]);

  // Support advanced filtering comparisons (price[gte]=50, price[lte]=150)
  let queryStr = JSON.stringify(reqQuery);
  queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, (match) => `$${match}`);

  let parsedQuery = JSON.parse(queryStr);

  // Full-Text Search integration (uses text index in Product schema)
  if (req.query.search) {
    parsedQuery.$text = { $search: req.query.search };
  }

  // Bind query builder
  query = Product.find(parsedQuery)
    .populate('category', 'name slug')
    .populate('subcategory', 'name slug');

  // Sorting logic (e.g. ?sort=price or ?sort=-createdAt)
  if (req.query.sort) {
    const sortBy = req.query.sort.split(',').join(' ');
    query = query.sort(sortBy);
  } else {
    query = query.sort('-createdAt'); // Default: newest first
  }

  // Field selection filter (e.g. ?select=name,price returns only names and prices)
  if (req.query.select) {
    const fields = req.query.select.split(',').join(' ');
    query = query.select(fields);
  }

  // Pagination setups (defaults: page 1, 10 items per page)
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const total = await Product.countDocuments(parsedQuery);

  query = query.skip(startIndex).limit(limit);

  // Execute database query
  const products = await query;

  // Pagination navigation helpers
  const pagination = {};
  if (endIndex < total) {
    pagination.next = { page: page + 1, limit };
  }
  if (startIndex > 0) {
    pagination.prev = { page: page - 1, limit };
  }

  res.status(200).json({
    success: true,
    count: products.length,
    total,
    pagination,
    products,
  });
});

// @desc    Retrieve details for a single product by ID
// @route   GET /api/v1/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id)
    .populate('category', 'name slug')
    .populate('subcategory', 'name slug');

  if (!product) {
    return next(new ErrorResponse(`Product not found with database ID of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    product,
  });
});

// @desc    Create a new product catalog listing
// @route   POST /api/v1/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res, next) => {
  const { name, description, price, discountPrice, category, subcategory, brand, stock, images } = req.body;

  // Verify category exists
  const parentCategory = await Category.findById(category);
  if (!parentCategory) {
    return next(new ErrorResponse(`Parent category not found with ID of ${category}`, 404));
  }

  // Verify subcategory if provided
  if (subcategory) {
    const parentSub = await Subcategory.findById(subcategory);
    if (!parentSub) {
      return next(new ErrorResponse(`Subcategory not found with ID of ${subcategory}`, 404));
    }
  }

  const product = await Product.create({
    name,
    description,
    price,
    discountPrice,
    category,
    subcategory,
    brand,
    stock,
    images,
  });

  res.status(201).json({
    success: true,
    product,
  });
});

// @desc    Update product catalog listing details
// @route   PUT /api/v1/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res, next) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ErrorResponse(`Product not found with database ID of ${req.params.id}`, 404));
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true, // Enforce schema validations on update operations
  });

  res.status(200).json({
    success: true,
    product,
  });
});

// @desc    Delete product catalog listing
// @route   DELETE /api/v1/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ErrorResponse(`Product not found with database ID of ${req.params.id}`, 404));
  }

  await product.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Product listing removed from database successfully',
  });
});
