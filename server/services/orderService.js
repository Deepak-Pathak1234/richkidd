import crypto from 'crypto';
import mongoose from 'mongoose';
import { Cart } from '../models/Cart.js';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { ApiError } from '../utils/ApiError.js';

function generateOrderNumber() {
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `RK-${new Date().getFullYear()}-${suffix}`;
}

function isReplicaSetError(err) {
  return (
    err?.code === 20 ||
    err?.codeName === 'IllegalOperation' ||
    String(err?.message || '').includes('Transaction numbers are only allowed')
  );
}

/**
 * Step 1 of Checkout: Creates a pending order using trusted DB prices and validates stock
 * WITHOUT deducting inventory yet. Stock is deducted ONLY after verified payment.
 */
export async function createPendingOrder({
  userId,
  shippingAddress,
  idempotencyKey,
  paymentMethod = 'razorpay',
}) {
  if (idempotencyKey) {
    const existing = await Order.findOne({ user: userId, idempotencyKey });
    if (existing) return existing;
  }

  const cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart || cart.items.length === 0) {
    throw new ApiError(400, 'Your cart is empty.');
  }

  const orderItems = [];
  let subtotal = 0;

  for (const entry of cart.items) {
    const product = entry.product;
    if (!product || !product.isActive) {
      throw new ApiError(400, 'One or more perfumes in your cart are no longer available.');
    }
    if (product.stock < entry.quantity) {
      throw new ApiError(
        409,
        `Insufficient stock for ${product.name}. Only ${product.stock} bottle(s) available.`
      );
    }

    const variant =
      product.variants.find((v) => v.sku === entry.sku) || product.variants[0];
    if (!variant) {
      throw new ApiError(400, `Invalid size/SKU for ${product.name}.`);
    }

    subtotal += variant.price * entry.quantity;
    orderItems.push({
      product: product._id,
      sku: variant.sku,
      name: product.name,
      slug: product.slug,
      size: variant.size,
      priceAtPurchase: variant.price,
      quantity: entry.quantity,
      image: product.images?.cutout || product.images?.poster || '',
    });
  }

  const shippingCharges = 0;
  const totalAmount = subtotal + shippingCharges;

  return Order.create({
    user: userId,
    orderNumber: generateOrderNumber(),
    ...(idempotencyKey ? { idempotencyKey } : {}),
    items: orderItems,
    shippingAddress,
    subtotal,
    shippingCharges,
    totalAmount,
    paymentMethod,
    paymentStatus: 'pending',
    orderStatus: 'pending',
    stockDeducted: false,
  });
}

/**
 * Step 2 (After Payment Verification / Captured Webhook):
 * Idempotently verifies & deducts stock atomically, marks order paid + confirmed, and clears user's cart.
 */
export async function finalizePaidOrder({
  orderId,
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature = '',
}) {
  const existingOrder = await Order.findById(orderId);
  if (!existingOrder) {
    throw new ApiError(404, 'Order not found.');
  }

  if (existingOrder.paymentStatus === 'paid' && existingOrder.stockDeducted) {
    return existingOrder;
  }

  const session = await mongoose.startSession();
  try {
    let finalized = null;

    await session.withTransaction(async () => {
      const order = await Order.findById(orderId).session(session);
      if (!order) throw new ApiError(404, 'Order not found.');

      if (order.paymentStatus === 'paid' && order.stockDeducted) {
        finalized = order;
        return;
      }

      if (!order.stockDeducted) {
        for (const item of order.items) {
          const updatedProduct = await Product.findOneAndUpdate(
            {
              _id: item.product,
              isActive: true,
              stock: { $gte: item.quantity },
            },
            { $inc: { stock: -item.quantity } },
            { new: true, session }
          );

          if (!updatedProduct) {
            throw new ApiError(
              409,
              `Stock became insufficient for ${item.name} during payment confirmation.`
            );
          }
        }
      }

      order.paymentStatus = 'paid';
      if (order.orderStatus === 'pending') {
        order.orderStatus = 'confirmed';
      }
      order.stockDeducted = true;
      if (razorpayOrderId) order.razorpayOrderId = razorpayOrderId;
      if (razorpayPaymentId) order.razorpayPaymentId = razorpayPaymentId;
      if (razorpaySignature) order.razorpaySignature = razorpaySignature;
      order.paymentFailureReason = '';
      order.paidAt = new Date();

      await order.save({ session });

      await Cart.findOneAndUpdate(
        { user: order.user },
        { $set: { items: [] } },
        { session }
      );

      finalized = order;
    });

    return finalized;
  } catch (err) {
    if (!isReplicaSetError(err)) {
      throw err;
    }
    return finalizePaidOrderStandalone({
      orderId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });
  } finally {
    await session.endSession();
  }
}

async function finalizePaidOrderStandalone({
  orderId,
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature = '',
}) {
  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, 'Order not found.');

  if (order.paymentStatus === 'paid' && order.stockDeducted) {
    return order;
  }

  const deducted = [];
  try {
    if (!order.stockDeducted) {
      for (const item of order.items) {
        const updatedProduct = await Product.findOneAndUpdate(
          {
            _id: item.product,
            isActive: true,
            stock: { $gte: item.quantity },
          },
          { $inc: { stock: -item.quantity } },
          { new: true }
        );

        if (!updatedProduct) {
          throw new ApiError(
            409,
            `Stock became insufficient for ${item.name} during payment confirmation.`
          );
        }
        deducted.push({ productId: item.product, quantity: item.quantity });
      }
    }

    order.paymentStatus = 'paid';
    if (order.orderStatus === 'pending') {
      order.orderStatus = 'confirmed';
    }
    order.stockDeducted = true;
    if (razorpayOrderId) order.razorpayOrderId = razorpayOrderId;
    if (razorpayPaymentId) order.razorpayPaymentId = razorpayPaymentId;
    if (razorpaySignature) order.razorpaySignature = razorpaySignature;
    order.paymentFailureReason = '';
    order.paidAt = new Date();

    await order.save();
    await Cart.findOneAndUpdate({ user: order.user }, { $set: { items: [] } });

    return order;
  } catch (err) {
    for (const d of deducted) {
      await Product.updateOne(
        { _id: d.productId },
        { $inc: { stock: d.quantity } }
      );
    }
    throw err;
  }
}

export async function markOrderPaymentFailed({
  orderId,
  reason = 'Payment could not be completed.',
  cancelledByUser = false,
}) {
  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, 'Order not found.');

  if (order.paymentStatus === 'paid') {
    return order;
  }

  order.paymentStatus = cancelledByUser ? 'cancelled' : 'failed';
  if (cancelledByUser) {
    order.orderStatus = 'cancelled';
  }
  order.paymentFailureReason = reason;
  await order.save();

  return order;
}

export async function restoreStockForCancelledOrder(orderId, { newOrderStatus = 'cancelled', newPaymentStatus } = {}) {
  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, 'Order not found.');

  if (order.stockDeducted) {
    for (const item of order.items) {
      await Product.updateOne(
        { _id: item.product },
        { $inc: { stock: item.quantity } }
      );
    }
    order.stockDeducted = false;
  }

  order.orderStatus = newOrderStatus;
  if (newPaymentStatus) {
    order.paymentStatus = newPaymentStatus;
  }
  await order.save();

  return order;
}
