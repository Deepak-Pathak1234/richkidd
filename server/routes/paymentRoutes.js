import { Router } from 'express';
import {
  createRazorpayPaymentOrder,
  reportPaymentFailure,
  simulateDevTestPayment,
  verifyRazorpayPayment,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { verifyCsrf } from '../middleware/csrfMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import {
  createPaymentOrderValidator,
  failPaymentValidator,
  verifyPaymentValidator,
} from '../validators/paymentValidators.js';

const router = Router();

router.use(protect);
router.use(verifyCsrf);

router.post(
  '/create-order',
  createPaymentOrderValidator,
  validateRequest,
  createRazorpayPaymentOrder
);
router.post(
  '/verify',
  verifyPaymentValidator,
  validateRequest,
  verifyRazorpayPayment
);
router.post('/test-sim-complete', simulateDevTestPayment);
router.post('/fail', failPaymentValidator, validateRequest, reportPaymentFailure);

export default router;
