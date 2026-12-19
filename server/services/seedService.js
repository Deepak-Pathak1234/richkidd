import { env } from '../config/env.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { User } from '../models/User.js';

const CATEGORIES_SEED = [
  {
    name: 'Woody & Spicy',
    slug: 'woody',
    key: 'Woody',
    code: '01',
    description: 'Bold spices, warm amber, and rich vanilla for evening wear.',
    image: 'alpha',
    featuredProductSlug: 'alpha',
  },
  {
    name: 'Fresh & Aromatic',
    slug: 'fresh',
    key: 'Fresh',
    code: '02',
    description: 'Crisp citrus, clean herbs, and smooth everyday woods.',
    image: 'main-character',
    featuredProductSlug: 'main-character',
  },
  {
    name: 'Floral & Citrus',
    slug: 'floral',
    key: 'Floral',
    code: '03',
    description: 'Light blooming flowers and fresh citrus for daytime charm.',
    image: 'soft-petals',
    featuredProductSlug: 'soft-petals',
  },
  {
    name: 'Sweet & Vanilla',
    slug: 'vanilla',
    key: 'Vanilla',
    code: '04',
    description: 'Rich roasted coffee, white florals, and warm vanilla.',
    image: 'badass-diva',
    featuredProductSlug: 'badass-diva',
  },
];

const PRODUCTS_SEED = [
  {
    slug: 'alpha',
    code: 'RK · 01',
    name: 'Alpha',
    inspiredBy: 'Inspired by Azzaro Most Wanted',
    subtitle: 'Bold. Addictive. Unforgettable.',
    family: 'Woody · Spicy · Vanilla',
    categoryKey: 'Woody',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    batchNo: 'BATCH 001',
    bestSeller: true,
    year: 2026,
    images: { poster: 'alpha', cutout: 'alpha-cutout' },
    accent: '#C6A15B',
    sillage: 'Strong & Warm',
    longevity: '8–10 Hours Stay',
    season: 'Evening & Party Wear',
    poeticExcerpt:
      'Bold, warm, and deeply addictive—made for nights when you want to stand out without trying too hard.',
    story:
      'Alpha opens with a crisp hit of spicy notes, melts into warm amber and rich vanilla, and settles onto dark woody accords that stay on your clothes well into the next day.',
    variants: [{ size: '20 ML', price: 549, sku: 'RK-ALP-020' }],
    basePrice: 549,
    notes: {
      top: [
        { name: 'Warm Spices', origin: 'Cardamom & Pepper' },
        { name: 'Fresh Ginger', origin: 'Bright Opening' },
      ],
      heart: [
        { name: 'Golden Amber', origin: 'Sweet Resin' },
        { name: 'Toffee Accord', origin: 'Smooth & Rich' },
      ],
      base: [
        { name: 'Rich Vanilla', origin: 'Creamy Sweetness' },
        { name: 'Woody Accord', origin: 'Smoked Amberwood' },
      ],
    },
    stock: 25,
    isActive: true,
  },
  {
    slug: 'main-character',
    code: 'RK · 02',
    name: 'Main Character',
    inspiredBy: 'Inspired by Dior Sauvage',
    subtitle: 'Fresh, Crisp & Confident All Day.',
    family: 'Aromatic · Woody · Fresh',
    categoryKey: 'Fresh',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    batchNo: 'BATCH 001',
    bestSeller: true,
    year: 2026,
    images: { poster: 'main-character', cutout: 'main-character-cutout' },
    accent: '#C6A15B',
    sillage: 'Clean & Noticeable',
    longevity: '8–10 Hours Stay',
    season: 'Office & Everyday Wear',
    poeticExcerpt:
      'Sharp citrus freshness balanced with clean aromatic herbs and smooth woods—your everyday signature.',
    story:
      'Main Character gives you an instant burst of juicy bergamot and pepper, followed by calming lavender and crisp woody notes that keep you feeling fresh even in humid Indian weather.',
    variants: [{ size: '20 ML', price: 499, sku: 'RK-MC-020' }],
    basePrice: 499,
    notes: {
      top: [
        { name: 'Fresh Bergamot', origin: 'Zesty Citrus' },
        { name: 'Crushed Pepper', origin: 'Crisp Kick' },
      ],
      heart: [
        { name: 'Aromatic Lavender', origin: 'Clean Floral Herb' },
        { name: 'Watery Freshness', origin: 'Breezy Core' },
      ],
      base: [
        { name: 'Woody Accord', origin: 'Dry Cedarwood' },
        { name: 'Clean Ambroxan', origin: 'Long-Lasting Musk' },
      ],
    },
    stock: 25,
    isActive: true,
  },
  {
    slug: 'soft-petals',
    code: 'RK · 03',
    name: 'Soft Petals',
    inspiredBy: 'Inspired by Gucci Flora',
    subtitle: 'A Floral Dream In Every Spray.',
    family: 'Floral · Citrus · Fresh',
    categoryKey: 'Floral',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    batchNo: 'BATCH 001',
    bestSeller: false,
    year: 2026,
    images: { poster: 'soft-petals', cutout: 'soft-petals-cutout' },
    accent: '#C6A15B',
    sillage: 'Soft & Graceful',
    longevity: '8–10 Hours Stay',
    season: 'Daytime & Brunch Wear',
    poeticExcerpt:
      'Light, blooming petals lifted with sparkling citrus—delicate, uplifting, and effortless from morning to evening.',
    story:
      'Soft Petals blends sweet citrus brightness with white gardenia, rose, and jasmine blossoms. Designed for effortless elegance that feels airy, fresh, and gently sweet.',
    variants: [{ size: '20 ML', price: 499, sku: 'RK-SP-020' }],
    basePrice: 499,
    notes: {
      top: [
        { name: 'Citrus Accord', origin: 'Sweet Mandarin' },
        { name: 'Pear Blossom', origin: 'Dewy Fruit' },
      ],
      heart: [
        { name: 'White Gardenia', origin: 'Fresh Petals' },
        { name: 'Pink Rose & Jasmine', origin: 'Soft Floral Bouquet' },
      ],
      base: [
        { name: 'Fresh Essence', origin: 'Clean White Musk' },
        { name: 'Light Brown Sugar', origin: 'Gentle Warmth' },
      ],
    },
    stock: 25,
    isActive: true,
  },
  {
    slug: 'badass-diva',
    code: 'RK · 04',
    name: 'Badass Diva',
    inspiredBy: 'Inspired by Good Girl',
    subtitle: 'Bold. Feminine. Unforgettable.',
    family: 'Vanilla · Coffee · Floral',
    categoryKey: 'Vanilla',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    batchNo: 'BATCH 001',
    bestSeller: true,
    year: 2026,
    images: { poster: 'badass-diva', cutout: 'badass-diva-cutout' },
    accent: '#C6A15B',
    sillage: 'Rich & Head-Turning',
    longevity: '8–10 Hours Stay',
    season: 'Date Nights & Celebrations',
    poeticExcerpt:
      'Creamy vanilla and roasted coffee wrapped around bright white florals—sweet, confident, and impossible to ignore.',
    story:
      'Badass Diva pairs a rich coffee-and-almond opening with luminous white flowers before drying down into warm, velvety vanilla and cocoa for unforgettable evenings.',
    variants: [{ size: '20 ML', price: 549, sku: 'RK-BD-020' }],
    basePrice: 549,
    notes: {
      top: [
        { name: 'Coffee Accord', origin: 'Roasted Espresso' },
        { name: 'Sweet Almond', origin: 'Smooth Opening' },
      ],
      heart: [
        { name: 'White Jasmine', origin: 'Night-Blooming Floral' },
        { name: 'Tuberose', origin: 'Creamy Petal' },
      ],
      base: [
        { name: 'Vanilla Notes', origin: 'Warm Tonka & Vanilla' },
        { name: 'Rich Cocoa', origin: 'Velvety Finish' },
      ],
    },
    stock: 25,
    isActive: true,
  },
];

export async function ensureInitialData() {
  // 1. Ensure 4 RICHKIDD categories exist
  const categoryMap = new Map();
  for (const cat of CATEGORIES_SEED) {
    let doc = await Category.findOne({ key: cat.key });
    if (!doc) {
      doc = await Category.create(cat);
    }
    categoryMap.set(cat.key, doc._id);
  }

  // 2. Seed the 4 real Batch 001 products once if collection is empty
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    const docs = PRODUCTS_SEED.map((item) => ({
      ...item,
      category: categoryMap.get(item.categoryKey),
    }));
    await Product.insertMany(docs);
    console.log('Seeded 4 RICHKIDD Batch 001 products into MongoDB.');
  }

  // 3. Bootstrap initial admin user only when configured via env
  if (env.adminSeedEmail && env.adminSeedPassword) {
    const existingAdmin = await User.findOne({ email: env.adminSeedEmail.toLowerCase() });
    if (!existingAdmin) {
      await User.create({
        name: env.adminSeedName,
        email: env.adminSeedEmail.toLowerCase(),
        phone: env.adminSeedPhone,
        password: env.adminSeedPassword,
        role: 'admin',
      });
      console.log(`Seeded admin account: ${env.adminSeedEmail.toLowerCase()}`);
    }
  }
}
