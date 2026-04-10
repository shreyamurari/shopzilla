// src/components/SkeletonCard/SkeletonCard.jsx
// Shimmer placeholder shown while products are loading

import React from 'react';
import styles from './SkeletonCard.module.css';

const SkeletonCard = () => (
  <div className={styles.card}>
    <div className={`${styles.img} shimmer`} />
    <div className={styles.body}>
      <div className={`${styles.line} ${styles.short} shimmer`} />
      <div className={`${styles.line} ${styles.long} shimmer`} />
      <div className={`${styles.line} ${styles.long} shimmer`} />
      <div className={`${styles.line} ${styles.medium} shimmer`} />
    </div>
  </div>
);

/** Renders n skeleton cards */
export const SkeletonGrid = ({ count = 8 }) => (
  <>
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i} />
    ))}
  </>
);

export default SkeletonCard;
