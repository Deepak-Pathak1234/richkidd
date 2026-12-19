import { Router } from 'express';
import {
  getProductById,
  listProducts,
  searchProducts,
} from '../controllers/productController.js';

const router = Router();

// /search must be registered before /:id so 'search' is not treated as an ID
router.get('/search', searchProducts);
router.get('/', listProducts);
router.get('/:id', getProductById);

export default router;
