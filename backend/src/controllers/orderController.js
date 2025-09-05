import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { items, paymentIntentId } = req.body; // items: [{productId, qty}]
  if (!Array.isArray(items) || items.length === 0) {
    res.status(400);
    throw new Error('No items');
  }
  // Recompute price server-side
  const ids = items.map(i => i.productId);
  const products = await Product.find({ _id: { $in: ids } });
  const map = new Map(products.map(p => [String(p._id), p]));
  const orderItems = items.map(i => {
    const p = map.get(String(i.productId));
    if (!p) throw new Error('Product missing');
    return { product: p._id, qty: i.qty, price: p.price };
  });
  const totalPrice = orderItems.reduce((acc, it) => acc + it.price * it.qty, 0);
  const order = await Order.create({ user: req.user._id, orderItems, totalPrice, isPaid: true, paidAt: new Date(), paymentIntentId });
  res.status(201).json(order);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('orderItems.product', 'name image');
  res.json(orders);
});

export const getAllOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
});
