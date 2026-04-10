// src/services/productService.js
// Simulates API calls — swap with real endpoints (fakestoreapi, etc.)

import { PRODUCTS } from '../data/products';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/** Fetch all products (simulates GET /products) */
export const fetchAllProducts = async () => {
  await delay(600); // simulate network latency
  return PRODUCTS;
};

/** Fetch single product by ID (simulates GET /products/:id) */
export const fetchProductById = async (id) => {
  await delay(300);
  const product = PRODUCTS.find((p) => p.id === Number(id));
  if (!product) throw new Error('Product not found');
  return product;
};

/** Fetch products by category (simulates GET /products?category=xxx) */
export const fetchProductsByCategory = async (category) => {
  await delay(400);
  if (category === 'All') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
};

/** Search products (simulates GET /products/search?q=xxx) */
export const searchProducts = async (query) => {
  await delay(300);
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
};
