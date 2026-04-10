// src/utils/helpers.js

/** Format number as Indian currency string */
export const formatPrice = (n) =>
  '₹' + Number(n).toLocaleString('en-IN');

/** Calculate discount percentage */
export const discountPercent = (original, current) =>
  Math.round((1 - current / original) * 100);

/** Render star string from numeric rating */
export const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '⭐'.repeat(full) + (half ? '✨' : '') + '☆'.repeat(empty);
};

/** Shuffle array (Fisher-Yates) */
export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Truncate text */
export const truncate = (str, n = 50) =>
  str.length > n ? str.substring(0, n) + '…' : str;
