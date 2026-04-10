// src/pages/Search/Search.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProductsThunk } from '../../redux/slices/productSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import { SkeletonGrid } from '../../components/SkeletonCard/SkeletonCard';
import styles from './Search.module.css';

const Search = () => {
  const dispatch = useDispatch();
  const { searchQuery, searchResults, loading } = useSelector((s) => s.products);

  useEffect(() => {
    if (searchQuery) dispatch(searchProductsThunk(searchQuery));
  }, [searchQuery, dispatch]);

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link> / <span>Search</span>
      </div>

      <div className={styles.header}>
        <h1>
          {searchQuery
            ? <>Results for "<span>{searchQuery}</span>"</>
            : 'Search Products'}
        </h1>
        {!loading && searchQuery && (
          <p className={styles.count}><strong>{searchResults.length}</strong> products found</p>
        )}
      </div>

      {/* Empty state */}
      {!loading && searchQuery && searchResults.length === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🔍</div>
          <h3>No results for "{searchQuery}"</h3>
          <p>Try different keywords or browse our categories</p>
          <Link to="/products" className={styles.browseBtn}>Browse All Products</Link>
        </div>
      )}

      {/* Grid */}
      <div className={styles.grid}>
        {loading
          ? <SkeletonGrid count={8} />
          : searchResults.map((p) => <ProductCard key={p.id} product={p} />)
        }
      </div>
    </div>
  );
};

export default Search;
