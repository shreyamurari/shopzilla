// src/components/Filters/Filters.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, clearFilters } from '../../redux/slices/productSlice';
import { CATEGORIES } from '../../data/products';
import styles from './Filters.module.css';

const RATINGS = [4, 3, 2, 1];

const Filters = () => {
  const dispatch = useDispatch();
  const { filters } = useSelector((s) => s.products);

  const handleCategory = (cat) => dispatch(setFilters({ category: cat }));
  const handlePrice    = (e)   => dispatch(setFilters({ maxPrice: Number(e.target.value) }));
  const handleRating   = (r)   => dispatch(setFilters({ minRating: r }));
  const handleClear    = ()    => dispatch(clearFilters());

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.title}>Filters</span>
        <button className={styles.clearBtn} onClick={handleClear}>Clear All</button>
      </div>

      {/* Category */}
      <div className={styles.section}>
        <div className={styles.sectionLabel}>Category</div>
        {CATEGORIES.map((cat) => (
          <label key={cat} className={styles.opt}>
            <input
              type="radio"
              name="category"
              checked={filters.category === cat}
              onChange={() => handleCategory(cat)}
            />
            <span className={styles.optLabel}>{cat}</span>
          </label>
        ))}
      </div>

      {/* Price range */}
      <div className={styles.section}>
        <div className={styles.sectionLabel}>Max Price</div>
        <input
          type="range"
          min={0}
          max={200000}
          step={500}
          value={filters.maxPrice}
          onChange={handlePrice}
        />
        <div className={styles.priceDisplay}>
          <span>₹0</span>
          <span className={styles.priceValue}>
            ₹{Number(filters.maxPrice).toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Rating */}
      <div className={styles.section}>
        <div className={styles.sectionLabel}>Minimum Rating</div>
        {RATINGS.map((r) => (
          <label key={r} className={styles.opt}>
            <input
              type="radio"
              name="rating"
              checked={filters.minRating === r}
              onChange={() => handleRating(r)}
            />
            <span className={styles.optLabel}>{'⭐'.repeat(r)} & above</span>
          </label>
        ))}
        <label className={styles.opt}>
          <input
            type="radio"
            name="rating"
            checked={filters.minRating === 0}
            onChange={() => handleRating(0)}
          />
          <span className={styles.optLabel}>All Ratings</span>
        </label>
      </div>
    </aside>
  );
};

export default Filters;
