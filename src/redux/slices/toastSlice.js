// src/redux/slices/toastSlice.js
// Global toast notification state

import { createSlice } from '@reduxjs/toolkit';

let toastId = 0;

const toastSlice = createSlice({
  name: 'toast',
  initialState: { messages: [] },

  reducers: {
    showToast(state, action) {
      const { message, type = 'default' } = action.payload;
      state.messages.push({ id: ++toastId, message, type });
    },
    removeToast(state, action) {
      state.messages = state.messages.filter((t) => t.id !== action.payload);
    },
  },
});

export const { showToast, removeToast } = toastSlice.actions;
export default toastSlice.reducer;
