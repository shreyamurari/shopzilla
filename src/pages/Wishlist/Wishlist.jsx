// src/pages/Wishlist/Wishlist.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from '../../redux/slices/cartSlice';
import useToast from '../../hooks/useToast';
import ProductCard from '../../components/ProductCard/ProductCard';
import styles from './Wishlist.module.css';

const Wishlist = () => {
  const dispatch = useDispatch();
  const toast    = useToast();
  const items    = useSelector((s) => s.wishlist.items);

  const addAllToCart = () => {
    items.forEach((item) => dispatch(addToCart(item)));
    toast.success(`${items.length} items added to cart! 🛒`);
  };

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>❤️</div>
        <h2>Your wishlist is empty</h2>
        <p>Save items you love to your wishlist. Review them anytime and easily move them to cart.</p>
        <Link to="/products" className={styles.shopBtn}>Discover Products</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>❤️ My Wishlist <span>({items.length})</span></h1>
        <button className={styles.addAllBtn} onClick={addAllToCart}>
          Add All to Cart
        </button>
      </div>
      <div className={styles.grid}>
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default Wishlist;
