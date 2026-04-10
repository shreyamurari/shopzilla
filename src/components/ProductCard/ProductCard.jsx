// src/components/ProductCard/ProductCard.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../../redux/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../../redux/slices/wishlistSlice';
import { formatPrice, discountPercent, renderStars } from '../../utils/helpers';
import useToast from '../../hooks/useToast';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const toast     = useToast();
  const isWished  = useSelector(selectIsWishlisted(product.id));
  const off       = discountPercent(product.originalPrice, product.price);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success('Added to cart 🛒');
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist ❤️');
  };

  const handleView = (e) => {
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  };

  return (
    <div className={styles.card} onClick={() => navigate(`/product/${product.id}`)}>
      {/* Image area */}
      <div className={styles.imgArea}>
        {off > 0 && <div className={styles.badge}>{off}% off</div>}
        <button
          className={`${styles.wishBtn} ${isWished ? styles.wished : ''}`}
          onClick={handleWishlist}
          title={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isWished ? '❤️' : '🤍'}
        </button>
        <span className={styles.emoji}>{product.emoji}</span>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.brand}>{product.brand}</div>
        <div className={styles.name}>{product.name}</div>
        <div className={styles.ratingRow}>
          <span className={styles.stars}>{renderStars(product.rating)}</span>
          <span className={styles.ratingCount}>({product.reviews.toLocaleString()})</span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <span className={styles.original}>{formatPrice(product.originalPrice)}</span>
          <span className={styles.off}>{off}% off</span>
        </div>
      </div>

      {/* Hover actions */}
      <div className={styles.actions}>
        <button className={styles.btnCart} onClick={handleAddToCart}>Add to Cart</button>
        <button className={styles.btnView} onClick={handleView}>View</button>
      </div>
    </div>
  );
};

export default ProductCard;
