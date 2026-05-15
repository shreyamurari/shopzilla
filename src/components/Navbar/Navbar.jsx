// src/components/Navbar/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartCount } from '../../redux/slices/cartSlice';
import { selectWishlistCount } from '../../redux/slices/wishlistSlice';
import { selectCurrentUser, logout } from '../../redux/slices/userSlice';
import { setFilters, setSearchQuery } from '../../redux/slices/productSlice';
import useDebounce from '../../hooks/useDebounce';
import { CATEGORIES } from '../../data/products';
import styles from './Navbar.module.css';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartCount   = useSelector(selectCartCount);
  const wishCount   = useSelector(selectWishlistCount);
  const currentUser = useSelector(selectCurrentUser);

  const [query,        setQuery]    = useState('');
  const [showUserMenu, setUserMenu] = useState(false);
  const [activeCategory, setActive] = useState('All');

  // ── Debounced search (350ms) ───────────────────────────────────────────
  const debouncedQuery = useDebounce(query, 350);

  React.useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      // User typed a real query → update Redux + navigate to search page
      dispatch(setSearchQuery(debouncedQuery));
      navigate('/search');
    } else if (debouncedQuery.trim() === '') {
      // Input was cleared → reset searchQuery in Redux so Listing/Home shows ALL products
      dispatch(setSearchQuery(''));
      // Only redirect away if we're currently on the search page
      if (window.location.pathname === '/search') {
        navigate('/products');
      }
    }
  }, [debouncedQuery, dispatch, navigate]);

  // Submit on Enter / search button press
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(setSearchQuery(query));
      navigate('/search');
    }
  };

  // ✕ clear button — immediately wipes query and shows all products
  const handleClearSearch = () => {
    setQuery('');
    dispatch(setSearchQuery(''));
    navigate('/products');
  };

  const handleCategory = (cat) => {
    setActive(cat);
    dispatch(setFilters({ category: cat }));
    navigate('/products');
  };

  const handleLogout = () => {
    dispatch(logout());
    setUserMenu(false);
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          Shop<span>Zilla</span>
        </Link>

        {/* Search bar */}
        <form className={styles.searchBar} onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products, brands and more…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {/* Show ✕ clear button only when there is text */}
          {query && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={handleClearSearch}
              title="Clear search"
            >
              ✕
            </button>
          )}
          <button type="submit" className={styles.searchBtn}>🔍</button>
        </form>

        {/* Nav actions */}
        <div className={styles.actions}>
          {/* Account / user menu */}
          <div
            className={styles.userMenu}
            onMouseEnter={() => setUserMenu(true)}
            onMouseLeave={() => setUserMenu(false)}
          >
            <button
              className={styles.navBtn}
              onClick={() => !currentUser && navigate('/auth')}
            >
              <span className={styles.icon}>👤</span>
              <span className={styles.label}>
                {currentUser ? currentUser.name.split(' ')[0] : 'Account'}
              </span>
            </button>
            {currentUser && showUserMenu && (
              <div className={styles.dropdown}>
                <div className={styles.dropItem} onClick={() => { navigate('/wishlist'); setUserMenu(false); }}>❤️ Wishlist</div>
                <div className={styles.dropItem} onClick={() => { navigate('/orders');   setUserMenu(false); }}>📦 Orders</div>
                <div className={styles.dropItem} onClick={handleLogout}>🚪 Logout</div>
              </div>
            )}
          </div>

          {/* Wishlist */}
          <Link to="/wishlist" className={styles.navBtn}>
            <span className={styles.icon}>❤️</span>
            <span className={styles.label}>Wishlist</span>
            {wishCount > 0 && <span className={styles.badge}>{wishCount}</span>}
          </Link>

          {/* Cart */}
          <Link to="/cart" className={styles.navBtn}>
            <span className={styles.icon}>🛒</span>
            <span className={styles.label}>Cart</span>
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
        </div>
      </nav>

      {/* Category bar */}
      <div className={styles.catBar}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`${styles.catLink} ${activeCategory === cat ? styles.catActive : ''}`}
            onClick={() => handleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
