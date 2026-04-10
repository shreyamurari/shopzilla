// src/components/Toast/Toast.jsx
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeToast } from '../../redux/slices/toastSlice';
import styles from './Toast.module.css';

const ToastItem = ({ toast }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => dispatch(removeToast(toast.id)), 2800);
    return () => clearTimeout(timer);
  }, [toast.id, dispatch]);

  return (
    <div className={`${styles.toast} ${styles[toast.type] || ''}`}>
      {toast.message}
    </div>
  );
};

const ToastContainer = () => {
  const messages = useSelector((s) => s.toast.messages);
  return (
    <div className={styles.wrap}>
      {messages.map((t) => <ToastItem key={t.id} toast={t} />)}
    </div>
  );
};

export default ToastContainer;
