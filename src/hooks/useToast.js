// src/hooks/useToast.js
// Convenience hook for dispatching toast notifications

import { useDispatch } from 'react-redux';
import { showToast } from '../redux/slices/toastSlice';

const useToast = () => {
  const dispatch = useDispatch();

  return {
    success: (message) => dispatch(showToast({ message, type: 'success' })),
    error:   (message) => dispatch(showToast({ message, type: 'error' })),
    info:    (message) => dispatch(showToast({ message, type: 'info' })),
    show:    (message) => dispatch(showToast({ message, type: 'default' })),
  };
};

export default useToast;
