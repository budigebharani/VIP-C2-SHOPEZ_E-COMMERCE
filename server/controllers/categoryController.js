import Category from '../models/Category.js';
import Subcategory from '../models/Subcategory.js';
import asyncHandler from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';

// @desc    Create a new product category
// @route   POST /api/v1/categories
// @access  Private/Admin
export const createCategory = asyncHandler(async (req, res, next) => {
  const { name, image } = req.body;

  if (!name) {
    return next(new ErrorResponse('Please provide a category name', 400));
  }

  const category = await Category.create({ name, image });

  res.status(201).json({
    success: true,
    category,
  });
});

// @desc    Retrieve all categories
// @route   GET /api/v1/categories
// @access  Public
export const getCategories = asyncHandler(async (req, res, next) => {
  const categories = await Category.find();

  res.status(200).json({
    success: true,
    count: categories.length,
    categories,
  });
});

// @desc    Create a new subcategory belonging to a parent category
// @route   POST /api/v1/categories/subcategories
// @access  Private/Admin
export const createSubcategory = asyncHandler(async (req, res, next) => {
  const { name, category } = req.body;

  if (!name || !category) {
    return next(new ErrorResponse('Please provide both subcategory name and parent category ID', 400));
  }

  // Validate parent category exists
  const parentCategory = await Category.findById(category);
  if (!parentCategory) {
    return next(new ErrorResponse(`Parent category not found with ID of ${category}`, 404));
  }

  const subcategory = await Subcategory.create({ name, category });

  res.status(201).json({
    success: true,
    subcategory,
  });
});

// @desc    Retrieve all subcategories or filter by parent category ID
// @route   GET /api/v1/categories/subcategories
// @access  Public
export const getSubcategories = asyncHandler(async (req, res, next) => {
  let query = {};

  if (req.query.category) {
    query.category = req.query.category;
  }

  const subcategories = await Subcategory.find(query).populate('category', 'name slug');

  res.status(200).json({
    success: true,
    count: subcategories.length,
    subcategories,
  });
});
