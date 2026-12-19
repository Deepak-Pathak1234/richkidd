import { body } from 'express-validator';

export const adminCreateProductValidator = [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Product name is required.'),
  body('slug').trim().isLength({ min: 2, max: 100 }).withMessage('Slug is required.'),
  body('code').trim().notEmpty().withMessage('Product code is required.'),
  body('categoryKey').trim().notEmpty().withMessage('Category key is required.'),
  body('basePrice').isFloat({ min: 1 }).withMessage('Valid base price is required.'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock cannot be negative.'),
];

export const adminUpdateStockValidator = [
  body('stock').isInt({ min: 0 }).withMessage('Stock must be 0 or greater.'),
];

export const adminCategoryValidator = [
  body('name').trim().notEmpty().withMessage('Category name is required.'),
  body('key').trim().notEmpty().withMessage('Category key is required.'),
  body('description').optional().trim(),
  body('image').optional().trim(),
];

export const adminOrderStatusValidator = [
  body('orderStatus')
    .isIn(['pending', 'confirmed', 'processing', 'packed', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid order status.'),
];
