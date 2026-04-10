// src/pages/Auth/Auth.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  loginUser,
  signupUser,
  setUser,
  clearError,
  selectAuthLoading,
  selectAuthError,
  selectCurrentUser,
} from '../../redux/slices/userSlice';
import useToast from '../../hooks/useToast';
import styles from './Auth.module.css';

const Auth = () => {
  const dispatch    = useDispatch();
  const navigate    = useNavigate();
  const toast       = useToast();

  const loading     = useSelector(selectAuthLoading);
  const authError   = useSelector(selectAuthError);
  const currentUser = useSelector(selectCurrentUser);

  const [tab,    setTab]    = useState('login');
  const [form,   setForm]   = useState({ name: '', email: '', mobile: '', password: '' });

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) navigate('/');
  }, [currentUser, navigate]);

  // Show error via toast
  useEffect(() => {
    if (authError) { toast.error(authError); dispatch(clearError()); }
  }, [authError, dispatch, toast]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleLogin = async () => {
    const res = await dispatch(loginUser({ email: form.email, password: form.password }));
    if (res.meta.requestStatus === 'fulfilled') {
      toast.success(`Welcome back! 🎉`);
      navigate('/');
    }
  };

  const handleSignup = async () => {
    const res = await dispatch(signupUser({ name: form.name, email: form.email, password: form.password }));
    if (res.meta.requestStatus === 'fulfilled') {
      toast.success(`Welcome to ShopZilla, ${form.name}! 🎉`);
      navigate('/');
    }
  };

  const handleGoogle = () => {
    dispatch(setUser({ name: 'Google User', email: 'user@gmail.com', avatar: 'G' }));
    toast.success('Logged in with Google! 🎉');
    navigate('/');
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.logo}>Shop<span>Zilla</span></div>
        <p className={styles.sub}>Your favourite online marketplace</p>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button className={`${styles.tab} ${tab === 'login'  ? styles.activeTab : ''}`} onClick={() => setTab('login')}>Login</button>
          <button className={`${styles.tab} ${tab === 'signup' ? styles.activeTab : ''}`} onClick={() => setTab('signup')}>Sign Up</button>
        </div>

        {tab === 'login' ? (
          <>
            <div className={styles.field}>
              <label>Email / Mobile</label>
              <input type="text" placeholder="Enter email or mobile" value={form.email} onChange={update('email')} />
            </div>
            <div className={styles.field}>
              <label>Password</label>
              <input type="password" placeholder="Enter your password" value={form.password} onChange={update('password')}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
            </div>
            <button className={styles.submitBtn} onClick={handleLogin} disabled={loading}>
              {loading ? 'Logging in…' : 'Login Securely'}
            </button>
            <p className={styles.forgot}>Forgot Password?</p>
          </>
        ) : (
          <>
            <div className={styles.field}>
              <label>Full Name</label>
              <input type="text" placeholder="Your full name" value={form.name} onChange={update('name')} />
            </div>
            <div className={styles.field}>
              <label>Email</label>
              <input type="email" placeholder="Your email address" value={form.email} onChange={update('email')} />
            </div>
            <div className={styles.field}>
              <label>Mobile</label>
              <input type="tel" placeholder="10-digit mobile number" value={form.mobile} onChange={update('mobile')} />
            </div>
            <div className={styles.field}>
              <label>Password</label>
              <input type="password" placeholder="Create a strong password" value={form.password} onChange={update('password')}
                onKeyDown={(e) => e.key === 'Enter' && handleSignup()} />
            </div>
            <button className={styles.submitBtn} onClick={handleSignup} disabled={loading}>
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </>
        )}

        <div className={styles.divider}>or continue with</div>

        <button className={styles.googleBtn} onClick={handleGoogle}>
          <span>🔵</span> Continue with Google
        </button>

        <p className={styles.legal}>
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Auth;
