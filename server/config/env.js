import dotenv from 'dotenv';

dotenv.config();

const DEFAULT_JWT_FALLBACK = 'richkidd_fallback_dev_secret_only';

function parseAllowedOrigins(raw) {
  const list = String(raw || 'http://localhost:5173')
    .split(',')
    .map((item) => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return list.length > 0 ? list : ['http://localhost:5173'];
}

const allowedOrigins = parseAllowedOrigins(process.env.CLIENT_URL);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/richkidd_perfumes',
  jwtSecret: process.env.JWT_SECRET || DEFAULT_JWT_FALLBACK,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: allowedOrigins[0],
  allowedOrigins,
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
  adminSeedEmail: process.env.ADMIN_SEED_EMAIL || '',
  adminSeedPassword: process.env.ADMIN_SEED_PASSWORD || '',
  adminSeedName: process.env.ADMIN_SEED_NAME || 'RICHKIDD Admin',
  adminSeedPhone: process.env.ADMIN_SEED_PHONE || '9876543210',
  razorpayMode: process.env.RAZORPAY_MODE || 'test',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || '',
};

export function hasRealRazorpayConfig() {
  return Boolean(
    env.razorpayKeyId &&
      env.razorpayKeySecret &&
      !env.razorpayKeyId.includes('your_') &&
      !env.razorpayKeySecret.includes('your_')
  );
}

export function assertProductionEnv() {
  if (!env.isProd) return;

  const errors = [];
  if (!process.env.JWT_SECRET || env.jwtSecret === DEFAULT_JWT_FALLBACK || env.jwtSecret.length < 24) {
    errors.push('JWT_SECRET must be set to a strong secret (>= 24 characters) in production.');
  }
  if (!process.env.MONGODB_URI) {
    errors.push('MONGODB_URI must be set in production.');
  }
  if (!process.env.CLIENT_URL) {
    errors.push('CLIENT_URL must be set to your deployed frontend origin in production.');
  }

  if (errors.length > 0) {
    throw new Error(`Invalid production environment:\n- ${errors.join('\n- ')}`);
  }
}
