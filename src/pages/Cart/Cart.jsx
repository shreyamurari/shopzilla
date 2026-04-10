// src/pages/Cart/Cart.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  removeFromCart,
  updateQty,
  applyPromo,
  clearCart,
  selectCartTotal,
} from '../../redux/slices/cartSlice';
import { toggleWishlist } from '../../redux/slices/wishlistSlice';
import { selectCurrentUser } from '../../redux/slices/userSlice';
import { formatPrice } from '../../utils/helpers';
import useToast from '../../hooks/useToast';
import styles from './Cart.module.css';

const Cart = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const toast     = useToast();

  const { items, promoApplied } = useSelector((s) => s.cart);
  const totals      = useSelector(selectCartTotal);
  const currentUser = useSelector(selectCurrentUser);

  const [promoCode, setPromoCode] = useState('');

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === 'SAVE10') {
      dispatch(applyPromo());
      toast.success('Promo code applied! 10% off 🎉');
    } else {
      toast.error('Invalid promo code');
    }
  };

  const handleCheckout = () => {
    if (!currentUser) {
      toast.error('Please login to checkout');
      navigate('/auth');
      return;
    }
    dispatch(clearCart());
    toast.success('Order placed successfully! 🎉');
    navigate('/orders');
  };

  const handleSaveLater = (item) => {
    dispatch(toggleWishlist(item));
    dispatch(removeFromCart(item.id));
    toast.success('Saved to wishlist ❤️');
  };

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet. Start shopping!</p>
        <Link to="/products" className={styles.shopBtn}>Shop Now</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        {/* Cart items */}
        <div>
          <h1 className={styles.title}>
            🛒 My Cart ({items.reduce((s, i) => s + i.qty, 0)} item{items.length > 1 ? 's' : ''})
          </h1>

          {items.map((item) => (
            <div key={item.id} className={styles.item}>
              <div
                className={styles.itemImg}
                onClick={() => navigate(`/product/${item.id}`)}
                style={{ cursor: 'pointer' }}
              >
                {item.emoji}
              </div>

              <div className={styles.itemInfo}>
                <div className={styles.itemBrand}>{item.brand}</div>
                <div
                  className={styles.itemName}
                  onClick={() => navigate(`/product/${item.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  {item.name}
                </div>
                <div className={styles.itemPrice}>{formatPrice(item.price * item.qty)}</div>

                <div className={styles.itemControls}>
                  {/* Qty stepper */}
                  <div className={styles.qtyBtns}>
                    <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty - 1 }))}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}>+</button>
                  </div>
                  <button className={styles.removeBtn} onClick={() => { dispatch(removeFromCart(item.id)); toast.show('Item removed'); }}>
                    🗑 Remove
                  </button>
                  <button className={styles.saveBtn} onClick={() => handleSaveLater(item)}>
                    ❤️ Save for later
                  </button>
                </div>
              </div>

              {/* Savings */}
              <div className={styles.itemSavings}>
                <span className={styles.strikePrice}>{formatPrice(item.originalPrice * item.qty)}</span>
                <span className={styles.savedAmt}>−{formatPrice((item.originalPrice - item.price) * item.qty)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className={styles.summary}>
          <h2>Order Summary</h2>

          <div className={styles.summaryRow}>
            <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.green}`}>
            <span>Discount</span>
            <span>−{formatPrice(totals.discount)}</span>
          </div>
          {promoApplied && (
            <div className={`${styles.summaryRow} ${styles.green}`}>
              <span>Promo (SAVE10)</span>
              <span>−{formatPrice(totals.promo)}</span>
            </div>
          )}
          <div className={styles.summaryRow}>
            <span>Delivery</span>
            <span>{totals.delivery === 0 ? <span className={styles.freeText}>FREE</span> : formatPrice(totals.delivery)}</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.total}`}>
            <span>Total</span>
            <span>{formatPrice(totals.total)}</span>
          </div>

          <div className={styles.savingsMsg}>
            🎉 You save {formatPrice(totals.discount + totals.promo)} on this order!
          </div>

          <button className={styles.checkoutBtn} onClick={handleCheckout}>
            Proceed to Checkout →
          </button>

          {/* Promo code */}
          {!promoApplied && (
            <div className={styles.promoRow}>
              <input
                type="text"
                placeholder='Try "SAVE10"'
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handlePromo()}
              />
              <button onClick={handlePromo}>Apply</button>
            </div>
          )}

          <p className={styles.secureNote}>🔒 Secure checkout with 256-bit encryption</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
