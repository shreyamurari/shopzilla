// src/hooks/useDebounce.js
// Custom hook — delays value update until user stops typing

import { useState, useEffect } from 'react';

/**
 * Returns a debounced version of the value.
 * @param {any} value - The value to debounce
 * @param {number} delay - Delay in ms (default 350)
 */
const useDebounce = (value, delay = 350) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // cleanup on each keystroke
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
