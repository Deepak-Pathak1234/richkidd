import crypto from 'crypto';
import Razorpay from 'razorpay';
import { env, hasRealRazorpayConfig } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const DEV_TEST_SIM_SECRET =
  process.env.RAZORPAY_DEV_SIM_SECRET || 'richkidd_local_rzp_test_sim_secret_2026';

let razorpayClient = null;

function getRazorpayClient() {
  if (!hasRealRazorpayConfig()) return null;
  if (!razorpayClient) {
    razorpayClient = new Razorpay({
      key_id: env.razorpayKeyId,
      key_secret: env.razorpayKeySecret,
    });
  }
  return razorpayClient;
}

function timingSafeHexEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

export async function createGatewayOrder(order) {
  const amountInPaise = Math.round(order.totalAmount * 100);
  const client = getRazorpayClient();

  if (client) {
    const rzpOrder = await client.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: order.orderNumber,
      notes: {
        internalOrderId: order._id.toString(),
        orderNumber: order.orderNumber,
      },
    });

    return {
      mode: 'razorpay',
      keyId: env.razorpayKeyId,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
    };
  }

  if (env.isProd) {
    throw new ApiError(500, 'Razorpay credentials are not configured in production.');
  }

  // Test-mode simulation fallback when merchant keys are not yet supplied in .env
  const simOrderId = `order_test_${crypto.randomBytes(6).toString('hex')}`;
  return {
    mode: 'test-simulation',
    keyId: 'rzp_test_placeholder',
    razorpayOrderId: simOrderId,
    amount: amountInPaise,
    currency: 'INR',
  };
}

export function getActivePaymentSecret(order) {
  if (hasRealRazorpayConfig()) return env.razorpayKeySecret;
  if (!env.isProd && order?.paymentMethod === 'razorpay_test_sim') {
    return DEV_TEST_SIM_SECRET;
  }
  return null;
}

export function verifyCheckoutSignature({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
  order,
}) {
  const secret = getActivePaymentSecret(order);
  if (!secret) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  return timingSafeHexEqual(expected, razorpaySignature);
}

export function generateDevTestPaymentCredentials(razorpayOrderId) {
  if (env.isProd || hasRealRazorpayConfig()) {
    throw new ApiError(403, 'Test simulation is disabled when real Razorpay keys are active.');
  }
  const razorpayPaymentId = `pay_test_${crypto.randomBytes(6).toString('hex')}`;
  const razorpaySignature = crypto
    .createHmac('sha256', DEV_TEST_SIM_SECRET)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  return { razorpayPaymentId, razorpaySignature };
}

export function verifyWebhookSignature(rawBodyBuffer, signatureHeader) {
  const secret =
    env.razorpayWebhookSecret && !env.razorpayWebhookSecret.includes('your_')
      ? env.razorpayWebhookSecret
      : !env.isProd
      ? DEV_TEST_SIM_SECRET
      : '';

  if (!secret || !signatureHeader) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBodyBuffer)
    .digest('hex');

  return timingSafeHexEqual(expected, signatureHeader);
}
