import { BOTTLE_ASSETS } from '../assets/bottles';

export const FRAGRANCES = [
  {
    id: 'rk-01',
    slug: 'alpha',
    code: 'RK · 01',
    name: 'Alpha',
    inspiredBy: 'Inspired by Azzaro Most Wanted',
    subtitle: 'Bold. Addictive. Unforgettable.',
    family: 'Woody · Spicy · Vanilla',
    categoryKey: 'Woody',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    bestSeller: true,
    year: 2026,
    batchNo: 'BATCH 001',
    image: BOTTLE_ASSETS.alpha,
    cutoutImage: BOTTLE_ASSETS['alpha-cutout'],
    accent: '#C6A15B',
    sillage: 'Strong & Warm',
    longevity: '8–10 Hours Stay',
    season: 'Evening & Party Wear',
    poeticExcerpt:
      'Bold, warm, and deeply addictive—made for nights when you want to stand out without trying too hard.',
    story:
      'Alpha opens with a crisp hit of spicy notes, melts into warm amber and rich vanilla, and settles onto dark woody accords that stay on your clothes well into the next day.',
    variants: [
      { size: '20 ML', price: 549, sku: 'RK-ALP-020' },
    ],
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
  },
  {
    id: 'rk-02',
    slug: 'main-character',
    code: 'RK · 02',
    name: 'Main Character',
    inspiredBy: 'Inspired by Dior Sauvage',
    subtitle: 'Fresh, Crisp & Confident All Day.',
    family: 'Aromatic · Woody · Fresh',
    categoryKey: 'Fresh',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    bestSeller: true,
    year: 2026,
    batchNo: 'BATCH 001',
    image: BOTTLE_ASSETS['main-character'],
    cutoutImage: BOTTLE_ASSETS['main-character-cutout'],
    accent: '#C6A15B',
    sillage: 'Clean & Noticeable',
    longevity: '8–10 Hours Stay',
    season: 'Office & Everyday Wear',
    poeticExcerpt:
      'Sharp citrus freshness balanced with clean aromatic herbs and smooth woods—your everyday signature.',
    story:
      'Main Character gives you an instant burst of juicy bergamot and pepper, followed by calming lavender and crisp woody notes that keep you feeling fresh even in humid Indian weather.',
    variants: [
      { size: '20 ML', price: 499, sku: 'RK-MC-020' },
    ],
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
  },
  {
    id: 'rk-03',
    slug: 'soft-petals',
    code: 'RK · 03',
    name: 'Soft Petals',
    inspiredBy: 'Inspired by Gucci Flora',
    subtitle: 'A Floral Dream In Every Spray.',
    family: 'Floral · Citrus · Fresh',
    categoryKey: 'Floral',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    bestSeller: false,
    year: 2026,
    batchNo: 'BATCH 001',
    image: BOTTLE_ASSETS['soft-petals'],
    cutoutImage: BOTTLE_ASSETS['soft-petals-cutout'],
    accent: '#C6A15B',
    sillage: 'Soft & Graceful',
    longevity: '8–10 Hours Stay',
    season: 'Daytime & Brunch Wear',
    poeticExcerpt:
      'Light, blooming petals lifted with sparkling citrus—delicate, uplifting, and effortless from morning to evening.',
    story:
      'Soft Petals blends sweet citrus brightness with white gardenia, rose, and jasmine blossoms. Designed for effortless elegance that feels airy, fresh, and gently sweet.',
    variants: [
      { size: '20 ML', price: 499, sku: 'RK-SP-020' },
    ],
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
  },
  {
    id: 'rk-04',
    slug: 'badass-diva',
    code: 'RK · 04',
    name: 'Badass Diva',
    inspiredBy: 'Inspired by Good Girl',
    subtitle: 'Bold. Feminine. Unforgettable.',
    family: 'Vanilla · Coffee · Floral',
    categoryKey: 'Vanilla',
    concentration: 'Eau De Parfum · 20ML',
    edition: 'Batch 001',
    bestSeller: true,
    year: 2026,
    batchNo: 'BATCH 001',
    image: BOTTLE_ASSETS['badass-diva'],
    cutoutImage: BOTTLE_ASSETS['badass-diva-cutout'],
    accent: '#C6A15B',
    sillage: 'Rich & Head-Turning',
    longevity: '8–10 Hours Stay',
    season: 'Date Nights & Celebrations',
    poeticExcerpt:
      'Creamy vanilla and roasted coffee wrapped around bright white florals—sweet, confident, and impossible to ignore.',
    story:
      'Badass Diva pairs a rich coffee-and-almond opening with luminous white flowers before drying down into warm, velvety vanilla and cocoa for unforgettable evenings.',
    variants: [
      { size: '20 ML', price: 549, sku: 'RK-BD-020' },
    ],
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
  },
];

export const FRAGRANCE_CATEGORIES = [
  {
    key: 'Woody',
    code: '01',
    title: 'Woody & Spicy',
    subtitle: 'Bold spices, warm amber, and rich vanilla for evening wear.',
    image: BOTTLE_ASSETS.alpha,
    slug: 'alpha',
  },
  {
    key: 'Fresh',
    code: '02',
    title: 'Fresh & Aromatic',
    subtitle: 'Crisp citrus, clean herbs, and smooth everyday woods.',
    image: BOTTLE_ASSETS['main-character'],
    slug: 'main-character',
  },
  {
    key: 'Floral',
    code: '03',
    title: 'Floral & Citrus',
    subtitle: 'Light blooming flowers and fresh citrus for daytime charm.',
    image: BOTTLE_ASSETS['soft-petals'],
    slug: 'soft-petals',
  },
  {
    key: 'Vanilla',
    code: '04',
    title: 'Sweet & Vanilla',
    subtitle: 'Rich roasted coffee, white florals, and warm vanilla.',
    image: BOTTLE_ASSETS['badass-diva'],
    slug: 'badass-diva',
  },
];

export const TESTIMONIALS = [
  {
    id: 't-01',
    quote:
      'Alpha easily lasts 9 hours on my shirt even in Mumbai humidity. Everybody at the party asked which perfume I was wearing.',
    author: 'Rohan Verma',
    role: 'Verified Buyer · Mumbai',
    fragrance: 'Alpha',
  },
  {
    id: 't-02',
    quote:
      'I carry Main Character in my office bag every day. Super fresh, clean, and the 20ml glass bottle looks so classy for the price.',
    author: 'Kabir Sharma',
    role: 'Verified Buyer · Bengaluru',
    fragrance: 'Main Character',
  },
  {
    id: 't-03',
    quote:
      'Badass Diva smells rich, sweet, and genuinely expensive without breaking the bank. Soft Petals is my go-to for daytime outings too!',
    author: 'Ananya Iyer',
    role: 'Verified Buyer · New Delhi',
    fragrance: 'Badass Diva',
  },
];

export const MAISON_PILLARS = [
  {
    index: '01',
    title: 'Long-Lasting Eau De Parfum',
    description:
      'High fragrance oil concentration made to stay fresh for 8–10 hours, even in warm Indian weather.',
  },
  {
    index: '02',
    title: 'Handy 20ML Travel Bottles',
    description:
      'Compact glass bottles that slip easily into your pocket, handbag, or gym kit wherever you go.',
  },
  {
    index: '03',
    title: 'International Vibes, Honest Price',
    description:
      'Inspired by the world’s most loved designer scents—crafted cleanly for everyday Indian luxury.',
  },
];
