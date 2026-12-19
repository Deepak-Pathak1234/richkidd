import mongoose from 'mongoose';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildSearchFilter(query) {
  const safe = escapeRegex(query.trim());
  const regex = new RegExp(safe, 'i');
  return {
    $or: [
      { name: regex },
      { family: regex },
      { categoryKey: regex },
      { inspiredBy: regex },
      { subtitle: regex },
      { story: regex },
      { 'notes.top.name': regex },
      { 'notes.heart.name': regex },
      { 'notes.base.name': regex },
    ],
  };
}

export const listProducts = asyncHandler(async (req, res) => {
  const {
    category,
    search,
    q,
    minPrice,
    maxPrice,
    inStock,
    bestSeller,
    sort = 'featured',
    page = 1,
    limit = 20,
  } = req.query;

  const filter = { isActive: true };

  if (category && category !== 'All') {
    filter.categoryKey = new RegExp(`^${escapeRegex(category)}$`, 'i');
  }

  if (bestSeller === 'true') {
    filter.bestSeller = true;
  }

  if (inStock === 'true') {
    filter.stock = { $gt: 0 };
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.basePrice = {};
    if (minPrice !== undefined && minPrice !== '') {
      filter.basePrice.$gte = Number(minPrice);
    }
    if (maxPrice !== undefined && maxPrice !== '') {
      filter.basePrice.$lte = Number(maxPrice);
    }
  }

  const searchTerm = (search || q || '').trim();
  if (searchTerm) {
    Object.assign(filter, buildSearchFilter(searchTerm));
  }

  const sortMap = {
    'price-asc': { basePrice: 1, code: 1 },
    'price-desc': { basePrice: -1, code: 1 },
    newest: { createdAt: -1, code: 1 },
    featured: { code: 1 },
  };
  const sortObj = sortMap[sort] || sortMap.featured;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 20));
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug key')
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
  res.json({
    success: true,
    products,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      pages: Math.ceil(total / limitNum),
    },
  });
});

export const searchProducts = asyncHandler(async (req, res) => {
  const q = (req.query.q || req.query.search || '').trim();
  const filter = { isActive: true };
  if (q) {
    Object.assign(filter, buildSearchFilter(q));
  }

  const products = await Product.find(filter)
    .populate('category', 'name slug key')
    .sort({ code: 1 })
    .limit(20)
    .lean();

  res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
  res.json({
    success: true,
    query: q,
    count: products.length,
    products,
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.Types.ObjectId.isValid(id)
    ? { $or: [{ _id: id }, { slug: id.toLowerCase() }], isActive: true }
    : { slug: id.toLowerCase(), isActive: true };

  const product = await Product.findOne(query)
    .populate('category', 'name slug key')
    .lean();
  if (!product) {
    throw new ApiError(404, 'Perfume not found.');
  }

  res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
  res.json({
    success: true,
    product,
  });
});

export const getCategories = asyncHandler(async (_req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ code: 1, name: 1 }).lean();
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  res.json({
    success: true,
    categories,
  });
});
