// src/pages/Home/Home.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loadProducts, setFilters } from '../../redux/slices/productSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import { SkeletonGrid } from '../../components/SkeletonCard/SkeletonCard';
import { shuffle } from '../../utils/helpers';
import useToast from '../../hooks/useToast';
import styles from './Home.module.css';

/* ── Sub-components ── */
const BannerCard = ({ color, icon, title, sub, onClick }) => (
  <div className={`${styles.bannerCard} ${styles[color]}`} onClick={onClick}>
    <div className={styles.bcIcon}>{icon}</div>
    <h3>{title}</h3>
    <p>{sub}</p>
  </div>
);

const SectionHeader = ({ title, accent, onSeeAll }) => (
  <div className={styles.sectionHeader}>
    <h2 className={styles.sectionTitle}>{title} <span>{accent}</span></h2>
    <button className={styles.seeAll} onClick={onSeeAll}>See All →</button>
  </div>
);

/* ── Main component ── */
const Home = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const toast     = useToast();
  const { items, loading } = useSelector((s) => s.products);

  // Async thunk — fetch all products on mount
  useEffect(() => {
    if (items.length === 0) dispatch(loadProducts());
  }, [dispatch, items.length]);

  const goCategory = (cat) => {
    dispatch(setFilters({ category: cat }));
    navigate('/products');
  };

  const trending   = shuffle([...items]).slice(0, 8);
  const electronics = items.filter((p) => p.category === 'Electronics').slice(0, 4);
  const fashion     = items.filter((p) => p.category === 'Fashion').slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero} onClick={() => navigate('/products')}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>🔥 Mega Sale — Up to 70% Off</div>
          <h1>Shop the <em>Latest</em><br />Trends Today</h1>
          <p>Millions of products, unbeatable prices, lightning fast delivery across India.</p>
          <div className={styles.heroBtns}>
            <button
              className={styles.btnPrimary}
              onClick={(e) => { e.stopPropagation(); navigate('/products'); }}
            >
              Explore Products
            </button>
            <button
              className={styles.btnOutline}
              onClick={(e) => { e.stopPropagation(); goCategory('Electronics'); }}
            >
              Shop Electronics
            </button>
          </div>
        </div>
        <div className={styles.heroImg}>🛍️</div>
      </section>

      {/* Banner grid */}
      <div className={styles.bannerGrid}>
        <BannerCard color="bc1" icon="📱" title="Electronics" sub="Gadgets & devices at best prices" onClick={() => goCategory('Electronics')} />
        <BannerCard color="bc2" icon="👗" title="Fashion"     sub="Trending styles, mega discounts"  onClick={() => goCategory('Fashion')} />
        <BannerCard color="bc3" icon="🏠" title="Home & Living" sub="Transform your space"            onClick={() => goCategory('Home & Living')} />
      </div>

      {/* Trending */}
      <div className={styles.section}>
        <SectionHeader title="🔥 Trending Now" accent="Today's Picks" onSeeAll={() => navigate('/products')} />
        <div className={styles.grid}>
          {loading ? <SkeletonGrid count={8} /> : trending.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* Newsletter strip */}
      <div className={styles.strip}>
        <div className={styles.stripInner}>
          <div>
            <h2>Get <span>10% Off</span> Your First Order</h2>
            <p>Sign up for exclusive deals and early access to sales.</p>
          </div>
          <div className={styles.stripForm}>
            <input type="email" placeholder="Your email address" />
            <button onClick={() => toast.success('You\'re subscribed! 🎉')}>Subscribe</button>
          </div>
        </div>
      </div>

      {/* Electronics */}
      <div className={styles.section}>
        <SectionHeader title="📱 Electronics" accent="Top Deals" onSeeAll={() => goCategory('Electronics')} />
        <div className={styles.grid}>
          {loading ? <SkeletonGrid count={4} /> : electronics.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* Fashion */}
      <div className={styles.section}>
        <SectionHeader title="👗 Fashion" accent="New Arrivals" onSeeAll={() => goCategory('Fashion')} />
        <div className={styles.grid}>
          {loading ? <SkeletonGrid count={4} /> : fashion.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
};

export default Home;
