import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema(
  {
    size: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    sku: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const noteItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    origin: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    inspiredBy: { type: String, trim: true, default: '' },
    subtitle: { type: String, trim: true, default: '' },
    family: { type: String, trim: true, default: '' },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
    categoryKey: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    concentration: { type: String, trim: true, default: 'Eau De Parfum · 20ML' },
    edition: { type: String, trim: true, default: 'Batch 001' },
    batchNo: { type: String, trim: true, default: 'BATCH 001' },
    bestSeller: { type: Boolean, default: false, index: true },
    year: { type: Number, default: 2026 },
    images: {
      poster: { type: String, required: true, trim: true },
      cutout: { type: String, required: true, trim: true },
    },
    accent: { type: String, default: '#C6A15B' },
    sillage: { type: String, trim: true, default: '' },
    longevity: { type: String, trim: true, default: '' },
    season: { type: String, trim: true, default: '' },
    poeticExcerpt: { type: String, trim: true, default: '' },
    story: { type: String, trim: true, default: '' },
    variants: {
      type: [variantSchema],
      validate: [(v) => Array.isArray(v) && v.length > 0, 'At least one variant is required'],
    },
    basePrice: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },
    notes: {
      top: { type: [noteItemSchema], default: [] },
      heart: { type: [noteItemSchema], default: [] },
      base: { type: [noteItemSchema], default: [] },
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 25,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

productSchema.index({
  name: 'text',
  family: 'text',
  inspiredBy: 'text',
  subtitle: 'text',
  story: 'text',
});
productSchema.index({ isActive: 1, categoryKey: 1, basePrice: 1 });

export const Product = mongoose.model('Product', productSchema);
