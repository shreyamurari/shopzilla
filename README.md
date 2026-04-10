# 🛍️ ShopZilla — Production React E-Commerce App

A full-featured, production-grade e-commerce frontend inspired by Amazon/Myntra.
Built with React 18, Redux Toolkit, React Router v6, and CSS Modules.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Open in browser
http://localhost:3000
```

---

## 📁 Folder Structure

```
shopzilla/
├── public/
│   └── index.html
└── src/
    ├── components/              # Reusable UI components
    │   ├── Navbar/
    │   │   ├── Navbar.jsx       # Sticky nav, search, cart/wish badges
    │   │   └── Navbar.module.css
    │   ├── ProductCard/
    │   │   ├── ProductCard.jsx  # Card with hover actions, wishlist
    │   │   └── ProductCard.module.css
    │   ├── Filters/
    │   │   ├── Filters.jsx      # Sidebar: category, price, rating
    │   │   └── Filters.module.css
    │   ├── SkeletonCard/
    │   │   ├── SkeletonCard.jsx # Shimmer loader
    │   │   └── SkeletonCard.module.css
    │   ├── Toast/
    │   │   ├── Toast.jsx        # Global notification system
    │   │   └── Toast.module.css
    │   └── Footer/
    │       ├── Footer.jsx
    │       └── Footer.module.css
    ├── pages/                   # Route-level page components (lazy loaded)
    │   ├── Home/                # Hero, banners, featured sections
    │   ├── Listing/             # Product grid + filters + pagination
    │   ├── Detail/              # Product detail, reviews, related
    │   ├── Cart/                # Cart items, promo, order summary
    │   ├── Wishlist/            # Saved items
    │   ├── Auth/                # Login / Signup
    │   ├── Search/              # Debounced search results
    │   ├── Orders/              # Order history
    │   └── NotFound/            # 404
    ├── redux/
    │   ├── store.js             # configureStore — combines all slices
    │   └── slices/
    │       ├── productSlice.js  # Products, filters, search, async thunks
    │       ├── cartSlice.js     # Cart CRUD, qty, promo
    │       ├── wishlistSlice.js # Toggle wishlist
    │       ├── userSlice.js     # Auth state, login/signup thunks
    │       └── toastSlice.js    # Global notifications
    ├── services/
    │   └── productService.js    # Mock API layer (swap with real API here)
    ├── hooks/
    │   ├── useDebounce.js       # 350ms debounce for search
    │   └── useToast.js          # Convenience toast dispatcher
    ├── data/
    │   └── products.js          # 20 mock products + review data
    ├── utils/
    │   └── helpers.js           # formatPrice, stars, shuffle, truncate
    ├── App.jsx                  # Router + lazy page imports
    ├── index.jsx                # ReactDOM.createRoot + Redux Provider
    └── index.css                # Global CSS variables + reset
```

---

## 🔄 Redux Flow Explained

```
User Action (click "Add to Cart")
        ↓
Component dispatches action
  dispatch(addToCart(product))
        ↓
cartSlice reducer runs
  state.cart.items.push({ ...product, qty: 1 })
        ↓
React re-renders all subscribed components
  - CartBadge shows new count (via selectCartCount selector)
  - Cart page shows new item
  - Toast fires via separate showToast dispatch
```

### Async Thunk Flow (API calls)

```
Component mounts
  dispatch(loadProducts())          ← createAsyncThunk
        ↓
  Thunk dispatches: products/loadAll/pending
  state.loading = true  →  SkeletonGrid renders
        ↓
  await fetchAllProducts()          ← calls productService.js
  (simulates 600ms network delay)
        ↓
  Thunk dispatches: products/loadAll/fulfilled
  state.items = payload
  state.loading = false  →  ProductGrid renders
```

### Slices Summary

| Slice | State | Key Actions |
|-------|-------|-------------|
| `productSlice` | items, filters, pagination, loading | `loadProducts`, `setFilters`, `setCurrentPage` |
| `cartSlice` | items[], promoApplied | `addToCart`, `removeFromCart`, `updateQty`, `applyPromo` |
| `wishlistSlice` | items[] | `toggleWishlist`, `removeFromWishlist` |
| `userSlice` | currentUser, loading, error | `loginUser`, `signupUser`, `logout` |
| `toastSlice` | messages[] | `showToast`, `removeToast` |

---

## ✨ Features

### Core
- ✅ Home with hero, banners, category & featured sections
- ✅ Product listing with sidebar filters (category, price range, rating)
- ✅ Sort by: popularity, price low→high, price high→low, rating, newest
- ✅ Product detail: image gallery, reviews, related products
- ✅ Add to cart / remove / update quantity
- ✅ Cart with order summary, savings, checkout
- ✅ Wishlist — toggle & add all to cart
- ✅ Search with 350ms debounce
- ✅ Auth: login, signup, Google OAuth (UI only)

### Advanced
- ✅ Code splitting with `React.lazy` + `Suspense`
- ✅ Skeleton shimmer loaders during async fetches
- ✅ Debounced search (useDebounce custom hook)
- ✅ Pagination (12 products per page)
- ✅ Responsive — mobile, tablet, desktop
- ✅ Promo code (try: `SAVE10`)
- ✅ Empty states for cart, wishlist, search, 404
- ✅ Sticky navbar with live cart/wishlist badges
- ✅ Hover-reveal card actions (Add to Cart / View)
- ✅ Toast notification system (Redux-driven)

---

## 🔌 Swapping Mock API with Real API

All API calls are centralized in `src/services/productService.js`.
To connect a real backend (e.g. fakestoreapi.com):

```js
// Before (mock)
export const fetchAllProducts = async () => {
  await delay(600);
  return PRODUCTS;
};

// After (real API)
export const fetchAllProducts = async () => {
  const res = await fetch('https://fakestoreapi.com/products');
  return res.json();
};
```

The Redux thunks in `productSlice.js` automatically handle
loading/error states — no other changes needed.

---

## 🧪 Test Credentials

| Field | Value |
|-------|-------|
| Email | any@email.com |
| Password | any value |
| Promo Code | `SAVE10` |

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.2 | UI framework |
| Redux Toolkit | 2.2 | State management |
| React Redux | 9.1 | React-Redux bindings |
| React Router | 6.22 | Client-side routing |
| CSS Modules | built-in | Scoped component styles |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| < 480px | 2-col product grid, stacked banners |
| 480–768px | 2-col grid, 2-col banners |
| 768–900px | Filters stacked above grid |
| > 900px | Full 2-col sidebar + main layout |
