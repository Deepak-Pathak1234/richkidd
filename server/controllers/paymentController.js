import { env, hasRealRazorpayConfig } from '../config/env.js';
import { Order } from '../models/Order.js';
import { WebhookEvent } from '../models/WebhookEvent.js';
import {
  createPendingOrder,
  finalizePaidOrder,
  markOrderPaymentFailed,
  restoreStockForCancelledOrder,
} from '../services/orderService.js';
import {
  createGatewayOrder,
  generateDevTestPaymentCredentials,
  verifyCheckoutSignature,
  verifyWebhookSignature,
} from '../services/paymentService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createRazorpayPaymentOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, idempotencyKey } = req.body;
  const headerKey = req.headers['idempotency-key'];
  const effectiveKey =
    idempotencyKey || (typeof headerKey === 'string' ? headerKey : undefined);

  // If idempotencyKey matches an already-created pending order with a gateway ID, return it safely
  if (effectiveKey) {
    const existing = await Order.findOne({
      user: req.user._id,
      idempotencyKey: effectiveKey,
    });
    if (existing && existing.razorpayOrderId) {
      return res.status(200).json({
        success: true,
        order: existing,
        paymentSession: {
          mode:
            existing.paymentMethod === 'razorpay_test_sim'
              ? 'test-simulation'
              : 'razorpay',
          keyId: hasRealRazorpayConfig() ? env.razorpayKeyId : 'rzp_test_placeholder',
          razorpayOrderId: existing.razorpayOrderId,
          amount: Math.round(existing.totalAmount * 100),
          currency: 'INR',
        },
      });
    }
  }

  const order = await createPendingOrder({
    userId: req.user._id,
    shippingAddress,
    idempotencyKey: effectiveKey,
    paymentMethod: hasRealRazorpayConfig() ? 'razorpay' : 'razorpay_test_sim',
  });

  const paymentSession = await createGatewayOrder(order);
  order.razorpayOrderId = paymentSession.razorpayOrderId;
  order.paymentMethod =
    paymentSession.mode === 'razorpay' ? 'razorpay' : 'razorpay_test_sim';
  await order.save();

  res.status(201).json({
    success: true,
    order,
    paymentSession,
  });
});

export const verifyRazorpayPayment = asyncHandler(async (req, res) => {
  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const order = await Order.findById(orderId);
  if (!order) {
    throw new ApiError(404, 'Order not found.');
  }

  if (order.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You are not authorized to verify this order.');
  }

  if (order.razorpayOrderId && order.razorpayOrderId !== razorpay_order_id) {
    throw new ApiError(400, 'Razorpay order ID mismatch.');
  }

  const valid = verifyCheckoutSignature({
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
    order,
  });

  if (!valid) {
    await markOrderPaymentFailed({
      orderId: order._id,
      reason: 'Payment signature verification failed.',
      cancelledByUser: false,
    });
    throw new ApiError(400, 'Invalid payment signature. Payment not verified.');
  }

  const finalized = await finalizePaidOrder({
    orderId: order._id,
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
  });

  res.json({
    success: true,
    message: 'Payment verified and order confirmed.',
    order: finalized,
  });
});

/**
 * Dev-only helper when real Razorpay merchant keys are not yet configured in .env.
 * Generates an HMAC-SHA256 signature on the server using the dev test secret and
 * runs through the exact same verification + stock deduction pipeline.
 */
export const simulateDevTestPayment = asyncHandler(async (req, res) => {
  if (env.isProd || hasRealRazorpayConfig()) {
    throw new ApiError(403, 'Simulation endpoint is disabled when live/test Razorpay keys are active.');
  }

  const { orderId } = req.body;
  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, 'Order not found.');
  if (order.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Unauthorized.');
  }
  if (!order.razorpayOrderId) {
    throw new ApiError(400, 'Razorpay test order was not initialized.');
  }

  const creds = generateDevTestPaymentCredentials(order.razorpayOrderId);
  const valid = verifyCheckoutSignature({
    razorpayOrderId: order.razorpayOrderId,
    razorpayPaymentId: creds.razorpayPaymentId,
    razorpaySignature: creds.razorpaySignature,
    order,
  });

  if (!valid) {
    throw new ApiError(400, 'Test signature verification failed.');
  }

  const finalized = await finalizePaidOrder({
    orderId: order._id,
    razorpayOrderId: order.razorpayOrderId,
    razorpayPaymentId: creds.razorpayPaymentId,
    razorpaySignature: creds.razorpaySignature,
  });

  res.json({
    success: true,
    message: 'Razorpay Test Mode payment verified and order confirmed.',
    order: finalized,
  });
});

export const reportPaymentFailure = asyncHandler(async (req, res) => {
  const { orderId, reason, cancelledByUser = false } = req.body;

  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, 'Order not found.');
  if (order.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Unauthorized.');
  }

  const updated = await markOrderPaymentFailed({
    orderId: order._id,
    reason: reason || (cancelledByUser ? 'Payment cancelled by user.' : 'Payment failed.'),
    cancelledByUser: Boolean(cancelledByUser),
  });

  res.json({
    success: true,
    message: cancelledByUser ? 'Payment cancelled.' : 'Payment failure recorded.',
    order: updated,
  });
});

export const handleRazorpayWebhook = asyncHandler(async (req, res) => {
  const signature = req.headers['x-razorpay-signature'];
  const rawBody = Buffer.isBuffer(req.body)
    ? req.body
    : Buffer.from(JSON.stringify(req.body || {}), 'utf8');

  if (!verifyWebhookSignature(rawBody, signature)) {
    throw new ApiError(400, 'Invalid Razorpay webhook signature.');
  }

  const payload = JSON.parse(rawBody.toString('utf8'));
  const eventType = payload.event || 'unknown';
  const paymentEntity = payload.payload?.payment?.entity || {};
  const orderEntity = payload.payload?.order?.entity || {};
  const rzpOrderId = paymentEntity.order_id || orderEntity.id || '';
  const rzpPaymentId = paymentEntity.id || '';

  const eventId =
    req.headers['x-razorpay-event-id'] ||
    `${eventType}:${rzpOrderId}:${rzpPaymentId}`;

  // Idempotency check: prevent processing the exact same webhook event twice
  const alreadyProcessed = await WebhookEvent.findOne({ eventId });
  if (alreadyProcessed) {
    return res.json({
      success: true,
      duplicate: true,
      message: 'Webhook event already processed.',
    });
  }

  const order = rzpOrderId
    ? await Order.findOne({ razorpayOrderId: rzpOrderId })
    : null;

  if (order) {
    if (eventType === 'payment.captured' || eventType === 'order.paid') {
      await finalizePaidOrder({
        orderId: order._id,
        razorpayOrderId: rzpOrderId,
        razorpayPaymentId: rzpPaymentId,
      });
    } else if (eventType === 'payment.failed') {
      await markOrderPaymentFailed({
        orderId: order._id,
        reason: paymentEntity.error_description || 'Razorpay payment failed.',
        cancelledByUser: false,
      });
    } else if (eventType === 'refund.created' || eventType === 'payment.refunded') {
      await restoreStockForCancelledOrder(order._id, {
        newOrderStatus: 'cancelled',
        newPaymentStatus: 'refunded',
      });
    }
  }

  await WebhookEvent.create({
    eventId,
    eventType,
    razorpayOrderId: rzpOrderId,
    razorpayPaymentId: rzpPaymentId,
  });

  return res.json({ success: true, received: true, eventType });
});
