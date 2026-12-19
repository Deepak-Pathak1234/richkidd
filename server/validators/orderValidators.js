import { body } from 'express-validator';

export const createOrderValidator = [
  body('shippingAddress.fullName')
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Full name is required.'),
  body('shippingAddress.email')
    .trim()
    .isEmail()
    .withMessage('Valid email address is required.')
    .normalizeEmail(),
  body('shippingAddress.phone')
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Enter a valid 10-digit Indian mobile number starting with 6–9.'),
  body('shippingAddress.address')
    .trim()
    .isLength({ min: 8, max: 300 })
    .withMessage('Complete street address is required.'),
  body('shippingAddress.city')
    .trim()
    .notEmpty()
    .withMessage('City is required.'),
  body('shippingAddress.state')
    .trim()
    .notEmpty()
    .withMessage('State is required.'),
  body('shippingAddress.pinCode')
    .trim()
    .matches(/^[1-9]\d{5}$/)
    .withMessage('Enter a valid 6-digit Indian PIN code.'),
  body('idempotencyKey').optional().trim().isLength({ max: 100 }),
];
