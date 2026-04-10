// src/pages/Listing/Listing.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  loadProducts,
  setFilters,
  setCurrentPage,
  selectFilteredProducts,
} from '../../redux/slices/productSlice';
import Filters from '../../components/Filters/Filters';
import ProductCard from '../../components/ProductCard/ProductCard';
import { SkeletonGrid } from '../../components/SkeletonCard/SkeletonCard';
import styles from './Listing.module.css';

const SORT_OPTIONS = [
  { value: 'popular',    label: 'Popularity' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Customer Rating' },
  { value: 'newest',     label: 'Newest First' },
];

const Listing = () => {
  const dispatch = useDispatch();
  const { loading, filters, currentPage } = useSelector((s) => s.products);
  const { paginated, total, totalPages }  = useSelector(selectFilteredProducts);

  // Load products if not already loaded
  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  const handleSort = (e) => dispatch(setFilters({ sort: e.target.value }));

  return (
    <div>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link>
        <span> / </span>
        <span>{filters.category === 'All' ? 'All Products' : filters.category}</span>
      </div>

      <div className={styles.layout}>
        {/* Sidebar Filters */}
        <Filters />

        {/* Main content */}
        <main>
          {/* Toolbar */}
          <div className={styles.toolbar}>
            <p className={styles.count}>
              <strong>{total}</strong> products found
              {filters.category !== 'All' && <> in <em>{filters.category}</em></>}
            </p>
            <select className={styles.sortSelect} value={filters.sort} onChange={handleSort}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Empty state */}
          {!loading && total === 0 && (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query</p>
            </div>
          )}

          {/* Grid */}
          <div className={styles.grid}>
            {loading
              ? <SkeletonGrid count={12} />
              : paginated.map((p) => <ProductCard key={p.id} product={p} />)
            }
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={styles.pagination}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                <button
                  key={pg}
                  className={`${styles.pageBtn} ${pg === currentPage ? styles.active : ''}`}
                  onClick={() => { dispatch(setCurrentPage(pg)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                >
                  {pg}
                </button>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Listing;
