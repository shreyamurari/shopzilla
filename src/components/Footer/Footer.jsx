// src/components/Footer/Footer.jsx
import React from 'react';
import styles from './Footer.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.grid}>
      <div className={styles.col}>
        <h4 className={styles.logo}>Shop<span>Zilla</span></h4>
        <p>India's most trusted online marketplace with 10M+ products and unbeatable prices.</p>
      </div>
      <div className={styles.col}>
        <h4>Customer Service</h4>
        <a href="#">Help Center</a>
        <a href="#">Returns & Refunds</a>
        <a href="#">Order Tracking</a>
        <a href="#">Contact Us</a>
      </div>
      <div className={styles.col}>
        <h4>Company</h4>
        <a href="#">About Us</a>
        <a href="#">Careers</a>
        <a href="#">Press</a>
        <a href="#">Sustainability</a>
      </div>
      <div className={styles.col}>
        <h4>Legal</h4>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
        <a href="#">Cookie Policy</a>
      </div>
    </div>
    <div className={styles.bottom}>
      © 2024 ShopZilla Inc. Made with ❤️ in India
    </div>
  </footer>
);

export default Footer;
