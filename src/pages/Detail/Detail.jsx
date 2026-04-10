// src/pages/Detail/Detail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loadProductById } from '../../redux/slices/productSlice';
import { addToCart } from '../../redux/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../../redux/slices/wishlistSlice';
import { REVIEWS, PRODUCTS } from '../../data/products';
import { formatPrice, discountPercent, renderStars, shuffle } from '../../utils/helpers';
import ProductCard from '../../components/ProductCard/ProductCard';
import useToast from '../../hooks/useToast';
import styles from './Detail.module.css';

const Detail = () => {
  const { id }    = useParams();
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const toast     = useToast();

  const { currentProduct: product, detailLoading } = useSelector((s) => s.products);
  const isWished = useSelector(selectIsWishlisted(Number(id)));

  const [qty, setQty]             = useState(1);
  const [activeThumb, setThumb]   = useState(0);
  const [activeEmoji, setEmoji]   = useState('');

  useEffect(() => {
    dispatch(loadProductById(id));
    setQty(1);
    setThumb(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, dispatch]);

  useEffect(() => {
    if (product) setEmoji(product.emoji);
  }, [product]);

  if (detailLoading || !product) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Loading product…</p>
      </div>
    );
  }

  const off         = discountPercent(product.originalPrice, product.price);
  const thumbEmojis = [product.emoji, '🖼️', '📸', '🎞️'];
  const related     = shuffle(PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id)).slice(0, 4);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, qty }));
    toast.success('Added to cart 🛒');
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
    toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist ❤️');
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link> / <Link to="/products">{product.category}</Link> / <span>{product.name.substring(0, 35)}…</span>
      </div>

      {/* Main layout */}
      <div className={styles.layout}>
        {/* Images */}
        <div className={styles.imgSection}>
          <div className={styles.mainImg}>{activeEmoji || product.emoji}</div>
          <div className={styles.thumbs}>
            {thumbEmojis.map((e, i) => (
              <div
                key={i}
                className={`${styles.thumb} ${activeThumb === i ? styles.thumbActive : ''}`}
                onClick={() => { setThumb(i); setEmoji(e); }}
              >
                {e}
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className={styles.info}>
          <div className={styles.brand}>{product.brand}</div>
          <h1 className={styles.name}>{product.name}</h1>

          <div className={styles.ratingRow}>
            <span className={styles.stars}>{renderStars(product.rating)}</span>
            <strong>{product.rating}</strong>
            <span className={styles.reviewCount}>({product.reviews.toLocaleString()} reviews)</span>
            <span className={styles.inStock}>✓ In Stock</span>
          </div>

          <div className={styles.priceBlock}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
            <span className={styles.offBadge}>{off}% off</span>
          </div>

          <p className={styles.desc}>{product.desc}</p>

          <div className={styles.metaGrid}>
            {[
              ['Brand', product.brand],
              ['Category', product.category],
              ['Rating', `⭐ ${product.rating} / 5.0`],
              ['Delivery', 'Free by Tomorrow'],
            ].map(([label, value]) => (
              <div key={label} className={styles.metaItem}>
                <div className={styles.metaLabel}>{label}</div>
                <div className={styles.metaValue}>{value}</div>
              </div>
            ))}
          </div>

          {/* Colors */}
          <div className={styles.colorsSection}>
            <div className={styles.colorsLabel}>Available Colors</div>
            <div className={styles.colorTags}>
              {product.colors.map((c) => (
                <span key={c} className={styles.colorTag}>{c}</span>
              ))}
            </div>
          </div>

          {/* Qty */}
          <div className={styles.qtyRow}>
            <span className={styles.qtyLabel}>Quantity</span>
            <div className={styles.qtyBtns}>
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
          </div>

          {/* CTA buttons */}
          <div className={styles.actions}>
            <button className={styles.btnCart} onClick={handleAddToCart}>🛒 Add to Cart</button>
            <button className={styles.btnBuy}  onClick={handleBuyNow}>⚡ Buy Now</button>
            <button
              className={`${styles.btnWish} ${isWished ? styles.wished : ''}`}
              onClick={handleWishlist}
            >
              ❤️
            </button>
          </div>

          {/* Trust badges */}
          <div className={styles.trustRow}>
            <span>🚚 Free Delivery</span>
            <span>↩️ 30-Day Returns</span>
            <span>🔒 Secure Payment</span>
            <span>✅ Authentic</span>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className={styles.reviewsSection}>
        <h2>Customer Reviews</h2>
        <div className={styles.reviewsSummary}>
          {/* Overall score */}
          <div className={styles.scoreBlock}>
            <div className={styles.bigScore}>{product.rating}</div>
            <div className={styles.bigStars}>{renderStars(product.rating)}</div>
            <div className={styles.reviewTotal}>{product.reviews.toLocaleString()} reviews</div>
          </div>
          {/* Bars */}
          <div className={styles.bars}>
            {[5, 4, 3, 2, 1].map((r) => {
              const pct = r === 5 ? 60 : r === 4 ? 25 : r === 3 ? 10 : r === 2 ? 3 : 2;
              return (
                <div key={r} className={styles.barRow}>
                  <span>{r} ⭐</span>
                  <div className={styles.barBg}><div className={styles.barFill} style={{ width: `${pct}%` }} /></div>
                  <span>{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {REVIEWS.map((r) => (
          <div key={r.id} className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
              <div className={styles.avatar}>{r.avatar}</div>
              <div>
                <div className={styles.reviewAuthor}>{r.author}</div>
                <div className={styles.reviewStars}>{'⭐'.repeat(r.rating)}</div>
              </div>
              <div className={styles.reviewDate}>{r.date}</div>
            </div>
            <p className={styles.reviewText}>{r.text}</p>
          </div>
        ))}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className={styles.relatedSection}>
          <h2>You May Also Like</h2>
          <div className={styles.relatedGrid}>
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
