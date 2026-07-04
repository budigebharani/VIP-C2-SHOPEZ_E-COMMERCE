import express from 'express';
import { createOrder, getMyOrders, getOrderById } from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All order routes require authentication
router.use(protect);

router.route('/').post(createOrder);
router.route('/my').get(getMyOrders);
router.route('/:id').get(getOrderById);

export default router;
