// src/redux/slices/wishlistSlice.js
// Manages wishlist — toggle add/remove

import { createSlice } from '@reduxjs/toolkit';

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
  },

  reducers: {
    toggleWishlist(state, action) {
      const product = action.payload;
      const idx = state.items.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        state.items.splice(idx, 1); // remove
      } else {
        state.items.push(product);  // add
      }
    },

    removeFromWishlist(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions;

export const selectIsWishlisted = (id) => (state) =>
  state.wishlist.items.some((i) => i.id === id);

export const selectWishlistCount = (state) => state.wishlist.items.length;

export default wishlistSlice.reducer;
