import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';

export const getProducts = asyncHandler(async (req, res) => {
  const { category, q } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (q) filter.name = { $regex: q, $options: 'i' };
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
});

export const getProduct = asyncHandler(async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(p);
});

export const createProduct = asyncHandler(async (req, res) => {
  const { name, image, category, description, price, countInStock } = req.body;
  const product = await Product.create({ name, image, category, description, price, countInStock });
  res.status(201).json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) {
    res.status(404);
    throw new Error('Product not found');
  }
  await p.deleteOne();
  res.json({ message: 'Product removed' });
});
