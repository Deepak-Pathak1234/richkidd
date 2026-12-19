import mongoose from 'mongoose';
import { Order } from '../models/Order.js';
import { createPendingOrder } from '../services/orderService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, idempotencyKey } = req.body;
  const headerKey = req.headers['idempotency-key'];

  // Orders created here start as paymentStatus: 'pending' with stockDeducted: false;
  // stock is deducted only after Razorpay payment verification.
  const order = await createPendingOrder({
    userId: req.user._id,
    shippingAddress,
    idempotencyKey: idempotencyKey || (typeof headerKey === 'string' ? headerKey : undefined),
  });

  res.status(201).json({
    success: true,
    message: 'Pending order created. Complete payment to confirm.',
    order,
  });
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({
    success: true,
    orders,
  });
});

export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.Types.ObjectId.isValid(id)
    ? { $or: [{ _id: id }, { orderNumber: id }] }
    : { orderNumber: id };

  const order = await Order.findOne(query).populate('user', 'name email phone');
  if (!order) {
    throw new ApiError(404, 'Order not found.');
  }

  const isOwner = order.user?._id?.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    throw new ApiError(403, 'You are not authorized to view this order.');
  }

  res.json({
    success: true,
    order,
  });
});
