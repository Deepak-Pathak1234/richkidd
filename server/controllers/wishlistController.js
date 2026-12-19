import mongoose from 'mongoose';
import { Product } from '../models/Product.js';
import { Wishlist } from '../models/Wishlist.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

async function resolveProduct(idOrSlug) {
  const query = mongoose.Types.ObjectId.isValid(idOrSlug)
    ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug.toLowerCase() }], isActive: true }
    : { slug: idOrSlug.toLowerCase(), isActive: true };
  return Product.findOne(query);
}

async function getHydratedWishlist(userId) {
  const wishlist = await Wishlist.findOne({ user: userId }).populate({
    path: 'products',
    match: { isActive: true },
  });
  return (wishlist?.products || []).filter(Boolean);
}

export const getWishlist = asyncHandler(async (req, res) => {
  const products = await getHydratedWishlist(req.user._id);
  res.json({ success: true, products });
});

export const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const product = await resolveProduct(productId);
  if (!product) {
    throw new ApiError(404, 'Perfume not found.');
  }

  // $addToSet prevents duplicate wishlist entries atomically
  await Wishlist.findOneAndUpdate(
    { user: req.user._id },
    { $addToSet: { products: product._id } },
    { upsert: true, new: true }
  );

  const products = await getHydratedWishlist(req.user._id);
  res.json({ success: true, products });
});

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const product = await resolveProduct(productId);
  const targetId = product ? product._id : productId;

  await Wishlist.findOneAndUpdate(
    { user: req.user._id },
    { $pull: { products: targetId } }
  );

  const products = await getHydratedWishlist(req.user._id);
  res.json({ success: true, products });
});
