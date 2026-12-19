import { Router } from 'express';
import {
  adminCreateCategory,
  adminCreateProduct,
  adminDashboardStats,
  adminDeleteCategory,
  adminDeleteOrDeactivateProduct,
  adminGetCustomerDetail,
  adminListCategories,
  adminListCustomers,
  adminListOrders,
  adminListProducts,
  adminUpdateCategory,
  adminUpdateOrderStatus,
  adminUpdateProduct,
  adminUpdateStock,
} from '../controllers/adminController.js';
import { authorizeAdmin, protect } from '../middleware/authMiddleware.js';
import { verifyCsrf } from '../middleware/csrfMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import {
  adminCategoryValidator,
  adminCreateProductValidator,
  adminOrderStatusValidator,
  adminUpdateStockValidator,
} from '../validators/adminValidators.js';

const router = Router();

router.use(protect);
router.use(authorizeAdmin);
router.use(verifyCsrf);

// Overview & Sales Analytics
router.get('/dashboard', adminDashboardStats);

// Products & Stock
router.get('/products', adminListProducts);
router.post('/products', adminCreateProductValidator, validateRequest, adminCreateProduct);
router.put('/products/:id', adminUpdateProduct);
router.patch('/products/:id/stock', adminUpdateStockValidator, validateRequest, adminUpdateStock);
router.delete('/products/:id', adminDeleteOrDeactivateProduct);

// Categories
router.get('/categories', adminListCategories);
router.post('/categories', adminCategoryValidator, validateRequest, adminCreateCategory);
router.put('/categories/:id', adminUpdateCategory);
router.delete('/categories/:id', adminDeleteCategory);

// Orders & Customers
router.get('/orders', adminListOrders);
router.patch('/orders/:id/status', adminOrderStatusValidator, validateRequest, adminUpdateOrderStatus);
router.get('/customers', adminListCustomers);
router.get('/customers/:id', adminGetCustomerDetail);

export default router;
