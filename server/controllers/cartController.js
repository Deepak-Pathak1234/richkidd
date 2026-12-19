import mongoose from 'mongoose';
import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';
import { buildTrustedCartResponse } from '../services/cartService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

async function resolveActiveProduct(idOrSlug) {
  const query = mongoose.Types.ObjectId.isValid(idOrSlug)
    ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug.toLowerCase() }], isActive: true }
    : { slug: idOrSlug.toLowerCase(), isActive: true };
  return Product.findOne(query);
}

export const getCart = asyncHandler(async (req, res) => {
  const cart = await buildTrustedCartResponse(req.user._id);
  res.json({ success: true, cart });
});

export const addToCart = asyncHandler(async (req, res) => {
  const { productId, sku, quantity = 1 } = req.body;
  const qty = Math.max(1, Math.min(10, parseInt(quantity, 10) || 1));

  const product = await resolveActiveProduct(productId);
  if (!product) {
    throw new ApiError(404, 'Perfume not found or unavailable.');
  }

  if (product.stock <= 0) {
    throw new ApiError(409, `${product.name} is currently out of stock.`);
  }

  const variant = sku
    ? product.variants.find((v) => v.sku === sku)
    : product.variants[0];

  if (!variant) {
    throw new ApiError(400, 'Selected bottle size/SKU is unavailable.');
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  const existingIndex = cart.items.findIndex(
    (entry) =>
      entry.product.toString() === product._id.toString() &&
      entry.sku === variant.sku
  );

  if (existingIndex >= 0) {
    const requestedQty = cart.items[existingIndex].quantity + qty;
    if (requestedQty > product.stock) {
      throw new ApiError(
        409,
        `Only ${product.stock} bottle(s) of ${product.name} available in stock.`
      );
    }
    cart.items[existingIndex].quantity = Math.min(10, requestedQty);
  } else {
    if (qty > product.stock) {
      throw new ApiError(
        409,
        `Only ${product.stock} bottle(s) of ${product.name} available in stock.`
      );
    }
    cart.items.push({
      product: product._id,
      sku: variant.sku,
      size: variant.size,
      quantity: qty,
    });
  }

  await cart.save();
  const hydrated = await buildTrustedCartResponse(req.user._id);
  res.status(200).json({ success: true, cart: hydrated });
});

export const updateCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { quantity, sku } = req.body;
  const qty = parseInt(quantity, 10);

  if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
    throw new ApiError(400, 'Quantity must be between 1 and 10.');
  }

  const product = await resolveActiveProduct(productId);
  if (!product) {
    throw new ApiError(404, 'Perfume not found.');
  }

  if (qty > product.stock) {
    throw new ApiError(
      409,
      `Only ${product.stock} bottle(s) of ${product.name} available in stock.`
    );
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    throw new ApiError(404, 'Cart not found.');
  }

  const item = cart.items.find(
    (entry) =>
      entry.product.toString() === product._id.toString() &&
      (!sku || entry.sku === sku)
  );

  if (!item) {
    throw new ApiError(404, 'Item not found in cart.');
  }

  item.quantity = qty;
  await cart.save();

  const hydrated = await buildTrustedCartResponse(req.user._id);
  res.json({ success: true, cart: hydrated });
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { sku } = req.query;

  const product = await resolveActiveProduct(productId);
  const targetId = product ? product._id.toString() : productId;

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return res.json({ success: true, cart: await buildTrustedCartResponse(req.user._id) });
  }

  cart.items = cart.items.filter((entry) => {
    const sameProduct = entry.product.toString() === targetId || entry.sku === productId;
    if (!sameProduct) return true;
    if (sku && entry.sku !== sku) return true;
    return false;
  });

  await cart.save();
  const hydrated = await buildTrustedCartResponse(req.user._id);
  return res.json({ success: true, cart: hydrated });
});

export const clearCart = asyncHandler(async (req, res) => {
  await Cart.findOneAndUpdate(
    { user: req.user._id },
    { $set: { items: [] } },
    { upsert: true }
  );
  const hydrated = await buildTrustedCartResponse(req.user._id);
  res.json({ success: true, cart: hydrated });
});
