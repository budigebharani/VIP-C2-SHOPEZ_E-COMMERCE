import express from 'express';
import {
  createCategory,
  getCategories,
  createSubcategory,
  getSubcategories,
} from '../controllers/categoryController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router
  .route('/')
  .post(protect, authorize('admin'), createCategory)
  .get(getCategories);

router
  .route('/subcategories')
  .post(protect, authorize('admin'), createSubcategory)
  .get(getSubcategories);

export default router;
