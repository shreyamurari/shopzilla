// src/redux/slices/userSlice.js
// Manages user authentication state (frontend only)

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ── Async Thunks ───────────────────────────────────────────────────────────

/** Simulate login API call */
export const loginUser = createAsyncThunk(
  'user/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      await new Promise((res) => setTimeout(res, 800)); // simulate network
      if (!email || !password) throw new Error('Invalid credentials');
      return { name: email.split('@')[0], email, avatar: email[0].toUpperCase() };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/** Simulate signup API call */
export const signupUser = createAsyncThunk(
  'user/signup',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      await new Promise((res) => setTimeout(res, 800));
      if (!name || !email || !password) throw new Error('All fields required');
      return { name, email, avatar: name[0].toUpperCase() };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ── Slice ──────────────────────────────────────────────────────────────────

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: null,
    loading: false,
    error: null,
  },

  reducers: {
    logout(state) {
      state.currentUser = null;
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
    // For OAuth (Google, etc.)
    setUser(state, action) {
      state.currentUser = action.payload;
    },
  },

  extraReducers: (builder) => {
    // loginUser
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // signupUser
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearError, setUser } = userSlice.actions;

export const selectCurrentUser = (state) => state.user.currentUser;
export const selectAuthLoading = (state) => state.user.loading;
export const selectAuthError = (state) => state.user.error;

export default userSlice.reducer;
