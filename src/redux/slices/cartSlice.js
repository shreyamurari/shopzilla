// src/redux/slices/cartSlice.js
// Manages shopping cart state

import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],        // { ...product, qty }
    promoApplied: false,
    promoDiscount: 0,
  },

  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        // cap at 10
        existing.qty = Math.min(existing.qty + (product.qty || 1), 10);
      } else {
        state.items.push({ ...product, qty: product.qty || 1 });
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    updateQty(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        if (qty <= 0) {
          state.items = state.items.filter((i) => i.id !== id);
        } else {
          item.qty = Math.min(qty, 10);
        }
      }
    },

    applyPromo(state) {
      state.promoApplied = true;
      state.promoDiscount = 10; // 10% off
    },

    clearCart(state) {
      state.items = [];
      state.promoApplied = false;
      state.promoDiscount = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQty, applyPromo, clearCart } =
  cartSlice.actions;

// ── Selectors ──────────────────────────────────────────────────────────────

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.qty, 0);

export const selectCartTotal = (state) => {
  const subtotal = state.cart.items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = state.cart.items.reduce(
    (s, i) => s + (i.originalPrice - i.price) * i.qty,
    0
  );
  const promo = state.cart.promoApplied
    ? Math.round(subtotal * (state.cart.promoDiscount / 100))
    : 0;
  const delivery = subtotal > 499 ? 0 : 49;
  return { subtotal, discount, promo, delivery, total: subtotal - promo + delivery };
};

export default cartSlice.reducer;
