import asyncHandler from 'express-async-handler';
import Stripe from 'stripe';
import Product from '../models/Product.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = asyncHandler(async (req, res) => {
  const { items } = req.body; // items: [{productId, qty}]
  if (!Array.isArray(items) || items.length === 0) {
    res.status(400);
    throw new Error('No items to pay for');
  }
  const ids = items.map(i => i.productId);
  const products = await Product.find({ _id: { $in: ids } });
  const map = new Map(products.map(p => [String(p._id), p]));
  const amount = items.reduce((acc, i) => {
    const p = map.get(String(i.productId));
    if (!p) throw new Error('Product missing');
    return acc + Math.round(p.price * 100) * i.qty; // cents
  }, 0);

  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: 'usd',
    automatic_payment_methods: { enabled: true }
  });

  res.json({ clientSecret: paymentIntent.client_secret });
});
