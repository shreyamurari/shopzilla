// src/redux/slices/productSlice.js
// Manages: product list, current product, loading state, search results

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchAllProducts,
  fetchProductById,
  searchProducts,
} from '../../services/productService';

// ── Async Thunks (simulate API calls) ──────────────────────────────────────

/** Fetch all products from mock API */
export const loadProducts = createAsyncThunk(
  'products/loadAll',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchAllProducts();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/** Fetch single product for detail page */
export const loadProductById = createAsyncThunk(
  'products/loadById',
  async (id, { rejectWithValue }) => {
    try {
      return await fetchProductById(id);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/** Search products with debounced query */
export const searchProductsThunk = createAsyncThunk(
  'products/search',
  async (query, { rejectWithValue }) => {
    try {
      return await searchProducts(query);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ── Slice ──────────────────────────────────────────────────────────────────

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],           // all products
    currentProduct: null,// product detail
    searchResults: [],   // search results
    searchQuery: '',
    loading: false,
    detailLoading: false,
    error: null,
    // Client-side filter/sort state
    filters: {
      category: 'All',
      maxPrice: 200000,
      minRating: 0,
      sort: 'popular',
    },
    currentPage: 1,
    itemsPerPage: 12,
  },

  reducers: {
    setFilters(state, action) {
      // Merge partial filter updates (e.g. { category: 'Electronics' })
      state.filters = { ...state.filters, ...action.payload };
      state.currentPage = 1; // reset pagination on filter change
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    clearFilters(state) {
      state.filters = { category: 'All', maxPrice: 200000, minRating: 0, sort: 'popular' };
      state.searchQuery = '';
      state.currentPage = 1;
    },
  },

  extraReducers: (builder) => {
    // loadProducts
    builder
      .addCase(loadProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // loadProductById
    builder
      .addCase(loadProductById.pending, (state) => {
        state.detailLoading = true;
        state.error = null;
      })
      .addCase(loadProductById.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.currentProduct = action.payload;
      })
      .addCase(loadProductById.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = action.payload;
      });

    // searchProductsThunk
    builder
      .addCase(searchProductsThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchProductsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchProductsThunk.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setFilters, setCurrentPage, setSearchQuery, clearFilters } =
  productSlice.actions;

// ── Selectors ──────────────────────────────────────────────────────────────

/** Returns filtered + sorted + paginated products */
export const selectFilteredProducts = (state) => {
  const { items, filters, currentPage, itemsPerPage, searchQuery } =
    state.products;

  let result = [...items];

  // Filter by category
  if (filters.category !== 'All') {
    result = result.filter((p) => p.category === filters.category);
  }
  // Filter by max price
  result = result.filter((p) => p.price <= filters.maxPrice);
  // Filter by rating
  if (filters.minRating > 0) {
    result = result.filter((p) => p.rating >= filters.minRating);
  }
  // Search query filter
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  // Sort
  if (filters.sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  else if (filters.sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  else if (filters.sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  else if (filters.sort === 'newest') result.sort((a, b) => b.id - a.id);

  return {
    all: result,
    total: result.length,
    totalPages: Math.ceil(result.length / itemsPerPage),
    paginated: result.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    ),
  };
};

export default productSlice.reducer;
