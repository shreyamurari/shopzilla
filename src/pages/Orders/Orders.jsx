// src/pages/Orders/Orders.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Orders.module.css';

// Mock order history data
const MOCK_ORDERS = [
  {
    id: 'SZ-2024-001',
    date: 'December 15, 2024',
    status: 'Delivered',
    items: [
      { name: 'Sony WH-1000XM5 Headphones', emoji: '🎧', price: 24990, qty: 1 },
    ],
    total: 24990,
  },
  {
    id: 'SZ-2024-002',
    date: 'December 20, 2024',
    status: 'Out for Delivery',
    items: [
      { name: "Levi's 511 Slim Fit Jeans", emoji: '👖', price: 2699, qty: 2 },
      { name: 'Nike Air Max 270', emoji: '👟', price: 8995, qty: 1 },
    ],
    total: 14393,
  },
];

const statusColor = {
  Delivered: 'green',
  'Out for Delivery': 'blue',
  Processing: 'gold',
  Cancelled: 'red',
};

const Orders = () => (
  <div className={styles.page}>
    <h1 className={styles.title}>📦 My Orders</h1>

    {MOCK_ORDERS.length === 0 ? (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📦</div>
        <h2>No orders yet</h2>
        <p>You haven't placed any orders. Start shopping!</p>
        <Link to="/products" className={styles.shopBtn}>Shop Now</Link>
      </div>
    ) : (
      MOCK_ORDERS.map((order) => (
        <div key={order.id} className={styles.orderCard}>
          <div className={styles.orderHeader}>
            <div>
              <span className={styles.orderId}>Order #{order.id}</span>
              <span className={styles.orderDate}>{order.date}</span>
            </div>
            <span className={`${styles.status} ${styles[statusColor[order.status]]}`}>
              {order.status}
            </span>
          </div>

          <div className={styles.orderItems}>
            {order.items.map((item, i) => (
              <div key={i} className={styles.orderItem}>
                <span className={styles.itemEmoji}>{item.emoji}</span>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemQty}>× {item.qty}</span>
                <span className={styles.itemPrice}>
                  ₹{(item.price * item.qty).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.orderFooter}>
            <span className={styles.totalLabel}>
              Total: <strong>₹{order.total.toLocaleString('en-IN')}</strong>
            </span>
            <div className={styles.orderActions}>
              <button className={styles.trackBtn}>Track Order</button>
              <button className={styles.invoiceBtn}>Download Invoice</button>
            </div>
          </div>
        </div>
      ))
    )}
  </div>
);

export default Orders;
