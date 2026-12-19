import { Router } from 'express';
import {
  addToCart,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';
import { verifyCsrf } from '../middleware/csrfMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { addToCartValidator, updateCartValidator } from '../validators/cartValidators.js';

const router = Router();

router.use(protect);
router.use(verifyCsrf);

router.get('/', getCart);
router.post('/', addToCartValidator, validateRequest, addToCart);
router.put('/:productId', updateCartValidator, validateRequest, updateCartItem);
router.delete('/:productId', removeCartItem);
router.delete('/', clearCart);

export default router;
