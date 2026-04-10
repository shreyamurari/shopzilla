// src/App.jsx
// Main app with React Router, lazy loading, and code splitting

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ToastContainer from './components/Toast/Toast';

// ── Lazy loaded pages (code splitting) ────────────────────────────────────
// Each page chunk is only fetched when the user navigates to that route
const Home     = lazy(() => import('./pages/Home/Home'));
const Listing  = lazy(() => import('./pages/Listing/Listing'));
const Detail   = lazy(() => import('./pages/Detail/Detail'));
const Cart     = lazy(() => import('./pages/Cart/Cart'));
const Wishlist = lazy(() => import('./pages/Wishlist/Wishlist'));
const Auth     = lazy(() => import('./pages/Auth/Auth'));
const Search   = lazy(() => import('./pages/Search/Search'));
const Orders   = lazy(() => import('./pages/Orders/Orders'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

// ── Page loading fallback ──────────────────────────────────────────────────
const PageLoader = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px',
    flexDirection: 'column',
    gap: '16px',
    color: 'var(--text3)',
  }}>
    <div style={{
      width: '40px',
      height: '40px',
      border: '3px solid var(--border2)',
      borderTopColor: 'var(--accent2)',
      borderRadius: '50%',
      animation: 'spin .8s linear infinite',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

const App = () => (
  <BrowserRouter>
    <Navbar />
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/products"   element={<Listing />} />
        <Route path="/product/:id" element={<Detail />} />
        <Route path="/cart"       element={<Cart />} />
        <Route path="/wishlist"   element={<Wishlist />} />
        <Route path="/auth"       element={<Auth />} />
        <Route path="/search"     element={<Search />} />
        <Route path="/orders"     element={<Orders />} />
        <Route path="*"           element={<NotFound />} />
      </Routes>
    </Suspense>
    <Footer />
    <ToastContainer />
  </BrowserRouter>
);

export default App;
