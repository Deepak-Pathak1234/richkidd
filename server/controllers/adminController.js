import { Category } from '../models/Category.js';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { User } from '../models/User.js';
import { restoreStockForCancelledOrder } from '../services/orderService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const LOW_STOCK_THRESHOLD = 5;

export const adminDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalProducts,
    activeProducts,
    totalOrders,
    pendingOrders,
    totalCustomers,
    lowStockProducts,
    outOfStockProducts,
    recentOrders,
    paidOrdersAgg,
    productSalesAgg,
    statusBreakdownAgg,
  ] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ isActive: true }),
    Order.countDocuments(),
    Order.countDocuments({ orderStatus: 'pending' }),
    User.countDocuments({ role: 'customer' }),
    Product.find({ isActive: true, stock: { $gt: 0, $lte: LOW_STOCK_THRESHOLD } })
      .select('name slug code stock basePrice categoryKey')
      .sort({ stock: 1 }),
    Product.find({ isActive: true, stock: 0 })
      .select('name slug code stock basePrice categoryKey'),
    Order.find()
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(6),
    Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          paidOrderCount: { $sum: 1 },
        },
      },
    ]),
    Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.slug',
          name: { $first: '$items.name' },
          unitsSold: { $sum: '$items.quantity' },
          revenue: { $sum: { $multiply: ['$items.priceAtPurchase', '$items.quantity'] } },
        },
      },
      { $sort: { revenue: -1 } },
    ]),
    Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  const revenueSummary = paidOrdersAgg[0] || { totalRevenue: 0, paidOrderCount: 0 };

  res.json({
    success: true,
    dashboard: {
      totalProducts,
      activeProducts,
      totalOrders,
      pendingOrders,
      totalCustomers,
      totalRevenue: revenueSummary.totalRevenue,
      paidOrderCount: revenueSummary.paidOrderCount,
      lowStockThreshold: LOW_STOCK_THRESHOLD,
      lowStockCount: lowStockProducts.length,
      outOfStockCount: outOfStockProducts.length,
      lowStockProducts,
      outOfStockProducts,
      recentOrders,
      salesOverview: {
        byProduct: productSalesAgg,
        byStatus: statusBreakdownAgg.reduce((acc, row) => {
          acc[row._id] = row.count;
          return acc;
        }, {}),
      },
    },
  });
});

export const adminListProducts = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 50));
  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find()
      .populate('category', 'name slug key')
      .sort({ code: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(),
  ]);

  res.json({
    success: true,
    products,
    pagination: { total, page, limit, pages: Math.ceil(total / limit) },
  });
});

export const adminCreateProduct = asyncHandler(async (req, res) => {
  const {
    name,
    slug,
    code,
    categoryKey,
    basePrice,
    stock = 25,
    inspiredBy = '',
    subtitle = '',
    family = '',
    concentration = 'Eau De Parfum · 20ML',
    batchNo = 'BATCH 001',
    bestSeller = false,
    images = { poster: 'alpha', cutout: 'alpha-cutout' },
    poeticExcerpt = '',
    story = '',
    variants,
    notes,
  } = req.body;

  const category = await Category.findOne({ key: categoryKey });
  if (!category) {
    throw new ApiError(400, `Category '${categoryKey}' does not exist.`);
  }

  const priceNum = Number(basePrice);
  const productVariants =
    Array.isArray(variants) && variants.length > 0
      ? variants
      : [{ size: '20 ML', price: priceNum, sku: `RK-${slug.toUpperCase()}-020` }];

  const product = await Product.create({
    name,
    slug: slug.toLowerCase(),
    code,
    category: category._id,
    categoryKey: category.key,
    basePrice: priceNum,
    stock: Math.max(0, Number(stock)),
    inspiredBy,
    subtitle,
    family,
    concentration,
    batchNo,
    bestSeller: Boolean(bestSeller),
    images,
    poeticExcerpt,
    story,
    variants: productVariants,
    notes: notes || { top: [], heart: [], base: [] },
    isActive: true,
  });

  res.status(201).json({ success: true, product });
});

export const adminUpdateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = { ...req.body };

  if (updates.categoryKey) {
    const category = await Category.findOne({ key: updates.categoryKey });
    if (!category) {
      throw new ApiError(400, `Category '${updates.categoryKey}' does not exist.`);
    }
    updates.category = category._id;
  }

  if (updates.basePrice !== undefined) {
    const nextPrice = Number(updates.basePrice);
    if (Number.isNaN(nextPrice) || nextPrice < 0) {
      throw new ApiError(400, 'Price must be a valid positive number.');
    }
    updates.basePrice = nextPrice;

    // Keep default variant price in sync if variants not separately passed
    if (!updates.variants) {
      const existing = await Product.findById(id);
      if (existing && existing.variants.length > 0) {
        updates.variants = existing.variants.map((v, idx) =>
          idx === 0 ? { ...v.toObject(), price: nextPrice } : v
        );
      }
    }
  }

  if (updates.stock !== undefined) {
    const s = Number(updates.stock);
    if (Number.isNaN(s) || s < 0) {
      throw new ApiError(400, 'Stock cannot be negative.');
    }
    updates.stock = s;
  }

  const product = await Product.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }

  res.json({ success: true, product });
});

export const adminUpdateStock = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { stock } = req.body;
  const nextStock = Number(stock);

  if (!Number.isInteger(nextStock) || nextStock < 0) {
    throw new ApiError(400, 'Stock must be a non-negative integer.');
  }

  const product = await Product.findByIdAndUpdate(
    id,
    { $set: { stock: nextStock } },
    { new: true, runValidators: true }
  );

  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }

  res.json({ success: true, product });
});

export const adminDeleteOrDeactivateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const hardDelete = req.query.hard === 'true';

  if (hardDelete) {
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) throw new ApiError(404, 'Product not found.');
    return res.json({ success: true, message: 'Product permanently deleted.' });
  }

  const product = await Product.findByIdAndUpdate(
    id,
    { $set: { isActive: false } },
    { new: true }
  );
  if (!product) throw new ApiError(404, 'Product not found.');

  return res.json({ success: true, message: 'Product deactivated.', product });
});

export const adminListCategories = asyncHandler(async (_req, res) => {
  const categories = await Category.find().sort({ code: 1, name: 1 });
  res.json({ success: true, categories });
});

export const adminCreateCategory = asyncHandler(async (req, res) => {
  const { name, key, description = '', image = '', code = '' } = req.body;
  const category = await Category.create({
    name,
    key,
    slug: key.toLowerCase(),
    description,
    image,
    code,
  });
  res.status(201).json({ success: true, category });
});

export const adminUpdateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const category = await Category.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) throw new ApiError(404, 'Category not found.');
  res.json({ success: true, category });
});

export const adminDeleteCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const category = await Category.findByIdAndUpdate(
    id,
    { $set: { isActive: false } },
    { new: true }
  );
  if (!category) throw new ApiError(404, 'Category not found.');
  res.json({ success: true, message: 'Category deactivated.', category });
});

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const adminListOrders = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 50 } = req.query;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 50));
  const skip = (pageNum - 1) * limitNum;

  const filter = {};
  if (status && status !== 'all') {
    filter.orderStatus = status;
  }

  if (search && search.trim()) {
    const safeRegex = new RegExp(escapeRegex(search.trim()), 'i');
    const matchedUsers = await User.find({
      $or: [{ name: safeRegex }, { email: safeRegex }],
    })
      .select('_id')
      .lean();
    const userIds = matchedUsers.map((u) => u._id);

    filter.$or = [
      { orderNumber: safeRegex },
      { 'shippingAddress.fullName': safeRegex },
      { 'shippingAddress.email': safeRegex },
      ...(userIds.length > 0 ? [{ user: { $in: userIds } }] : []),
    ];
  }

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Order.countDocuments(filter),
  ]);

  res.json({
    success: true,
    orders,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      pages: Math.ceil(total / limitNum),
    },
  });
});

export const adminUpdateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { orderStatus } = req.body;

  if (orderStatus === 'cancelled') {
    const existing = await Order.findById(id);
    if (!existing) throw new ApiError(404, 'Order not found.');

    const updated = await restoreStockForCancelledOrder(id, {
      newOrderStatus: 'cancelled',
      newPaymentStatus: existing.paymentStatus === 'paid' ? 'refunded' : existing.paymentStatus,
    });
    return res.json({ success: true, order: updated });
  }

  const order = await Order.findByIdAndUpdate(
    id,
    { $set: { orderStatus } },
    { new: true, runValidators: true }
  ).populate('user', 'name email phone');

  if (!order) throw new ApiError(404, 'Order not found.');

  return res.json({ success: true, order });
});

export const adminListCustomers = asyncHandler(async (req, res) => {
  const pageNum = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 50));
  const skip = (pageNum - 1) * limitNum;

  const [customers, total, orderStats] = await Promise.all([
    User.find({ role: 'customer' })
      .select('-password -__v')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    User.countDocuments({ role: 'customer' }),
    Order.aggregate([
      {
        $group: {
          _id: '$user',
          totalOrders: { $sum: 1 },
          totalSpending: {
            $sum: {
              $cond: [{ $eq: ['$paymentStatus', 'paid'] }, '$totalAmount', 0],
            },
          },
        },
      },
    ]),
  ]);

  const statsMap = new Map(orderStats.map((s) => [s._id?.toString(), s]));

  const enriched = customers.map((c) => {
    const stats = statsMap.get(c._id.toString()) || {
      totalOrders: 0,
      totalSpending: 0,
    };
    return {
      ...c,
      totalOrders: stats.totalOrders,
      totalSpending: stats.totalSpending,
    };
  });

  res.json({
    success: true,
    customers: enriched,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      pages: Math.ceil(total / limitNum),
    },
  });
});

export const adminGetCustomerDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const customer = await User.findOne({ _id: id, role: 'customer' }).select('-password');
  if (!customer) throw new ApiError(404, 'Customer not found.');

  const orders = await Order.find({ user: id }).sort({ createdAt: -1 });
  const totalSpending = orders.reduce(
    (sum, o) => (o.paymentStatus === 'paid' ? sum + o.totalAmount : sum),
    0
  );

  res.json({
    success: true,
    customer: {
      ...customer.toJSON(),
      totalOrders: orders.length,
      totalSpending,
    },
    orders,
  });
});
