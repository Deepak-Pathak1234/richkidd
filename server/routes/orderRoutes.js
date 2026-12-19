import { Router } from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderById,
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
import { verifyCsrf } from '../middleware/csrfMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { createOrderValidator } from '../validators/orderValidators.js';

const router = Router();

router.use(protect);
router.use(verifyCsrf);

router.post('/', createOrderValidator, validateRequest, createOrder);
router.get('/my-orders', getMyOrders);
router.get('/:id', getOrderById);

export default router;
