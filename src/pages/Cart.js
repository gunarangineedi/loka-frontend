import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderApi } from '../services/api';
import './Cart.css';

export default function Cart() {
  const { cart, updateItem, removeItem, clearLocalCart } = useCart();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [address, setAddress] = useState('');

  const handlePlaceOrder = async () => {
    setError('');
    setPlacing(true);
    try {
      await orderApi.place({ shippingAddress: address });
      clearLocalCart();
      navigate('/orders');
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to place order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-border)" strokeWidth="1.5" style={{ margin: '0 auto 20px' }}>
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            <h3>Your cart is empty</h3>
            <p style={{ marginBottom: 32 }}>Discover our luxury collections</p>
            <Link to="/products" className="btn btn-primary">Browse Collections</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '60px 0 80px' }}>
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="page-subtitle">{cart.totalItems} item{cart.totalItems !== 1 ? 's' : ''}</p>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.productImageUrl || 'https://via.placeholder.com/100x80?text=LOKA'}
                  alt={item.productName}
                  className="cart-item-img"
                  onError={e => { e.target.src = 'https://via.placeholder.com/100x80?text=LOKA'; }}
                />
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.productName}</h3>
                  <p className="cart-item-price">${Number(item.productPrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="cart-item-qty">
                  <button onClick={() => updateItem(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateItem(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="cart-item-subtotal">
                  ${Number(item.subtotal).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <button className="cart-item-remove" onClick={() => removeItem(item.id)} title="Remove">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4h6v2"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h2 className="cart-summary-title">Order Summary</h2>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${Number(cart.totalAmount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span style={{ color: 'var(--color-success)' }}>Free</span>
            </div>
            <hr className="divider" />
            <div className="cart-summary-row cart-total">
              <span>Total</span>
              <span>${Number(cart.totalAmount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>

            <div className="form-group" style={{ marginTop: 24 }}>
              <label>Shipping Address</label>
              <textarea
                rows={3}
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter your shipping address..."
                style={{ resize: 'vertical' }}
              />
            </div>

            {error && <p className="error-msg" style={{ marginBottom: 12 }}>{error}</p>}

            <button
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px' }}
              onClick={handlePlaceOrder}
              disabled={placing}
            >
              {placing ? 'Placing Order...' : 'Place Order'}
            </button>

            <Link to="/products" style={{ display: 'block', textAlign: 'center', marginTop: 16, fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
