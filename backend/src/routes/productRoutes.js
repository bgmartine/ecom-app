import { Router } from 'express';
import { getProducts, getProduct, createProduct, deleteProduct } from '../controllers/productController.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();
router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', protect, admin, createProduct);
router.delete('/:id', protect, admin, deleteProduct);
export default router;
