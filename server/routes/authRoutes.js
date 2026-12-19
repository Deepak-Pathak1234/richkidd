import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  getMe,
  login,
  logout,
  register,
  updateProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { verifyCsrf } from '../middleware/csrfMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import {
  loginValidator,
  registerValidator,
  updateProfileValidator,
} from '../validators/authValidators.js';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts. Please try again later.' },
});

router.post('/register', authLimiter, registerValidator, validateRequest, register);
router.post('/login', authLimiter, loginValidator, validateRequest, login);
router.post('/logout', verifyCsrf, logout);
router.get('/me', protect, getMe);
router.put('/me', protect, verifyCsrf, updateProfileValidator, validateRequest, updateProfile);

export default router;
