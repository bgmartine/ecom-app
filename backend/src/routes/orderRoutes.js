import { Router } from 'express';
import { createOrder, getMyOrders, getAllOrders } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();
router.post('/', protect, createOrder);
router.get('/mine', protect, getMyOrders);
router.get('/admin', protect, admin, getAllOrders);
export default router;
