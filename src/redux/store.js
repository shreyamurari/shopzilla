// src/redux/store.js
// Configures Redux store with all slices

import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import userReducer from './slices/userSlice';
import toastReducer from './slices/toastSlice';

const store = configureStore({
  reducer: {
    products: productReducer,   // productSlice
    cart:     cartReducer,      // cartSlice
    wishlist: wishlistReducer,  // wishlistSlice
    user:     userReducer,      // userSlice
    toast:    toastReducer,     // toastSlice
  },
  // Redux DevTools enabled automatically in development
});

export default store;
