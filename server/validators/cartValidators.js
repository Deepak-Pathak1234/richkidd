import { body, param } from 'express-validator';

export const addToCartValidator = [
  body('productId').trim().notEmpty().withMessage('Product ID is required.'),
  body('sku').optional().trim().notEmpty(),
  body('quantity')
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage('Quantity must be between 1 and 10.'),
];

export const updateCartValidator = [
  param('productId').trim().notEmpty().withMessage('Product ID is required.'),
  body('quantity')
    .isInt({ min: 1, max: 10 })
    .withMessage('Quantity must be an integer between 1 and 10.'),
  body('sku').optional().trim(),
];
