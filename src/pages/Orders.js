import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderApi } from '../services/api';
import './Orders.css';

const STATUS_BADGE = {
  PENDING:   'badge-muted',
  CONFIRMED: 'badge-gold',
  SHIPPED:   'badge-gold',
  DELIVERED: 'badge-success',
  CANCELLED: 'badge-error',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    orderApi.getAll()
      .then(res => setOrders(res.data))
      .catch(e => setError('Failed to load orders'))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm('Cancel this order?')) return;
    setCancelling(orderId);
    setError('');
    try {
      const res = await orderApi.cancel(orderId);
      setOrders(prev => prev.map(o => o.id === orderId ? res.data : o));
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to cancel order');
    } finally {
      setCancelling(null);
    }
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div style={{ padding: '60px 0 80px' }}>
      <div className="container">
        <h1 className="page-title">My Orders</h1>
        <p className="page-subtitle">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>

        {error && <p className="error-msg" style={{ marginBottom: 16 }}>{error}</p>}

        {orders.length === 0 ? (
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-border)" strokeWidth="1.5" style={{ margin: '0 auto 20px' }}>
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            <h3>No orders yet</h3>
            <p style={{ marginBottom: 32 }}>Start shopping to place your first order</p>
            <Link to="/products" className="btn btn-primary">Browse Collections</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header" onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
                  <div className="order-header-left">
                    <div className="order-number">#{order.orderNumber}</div>
                    <div className="order-meta">
                      <span>{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      <span>•</span>
                      <span>{order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? 's' : ''}</span>
                      {order.userName && <><span>•</span><span>{order.userName}</span></>}
                    </div>
                  </div>
                  <div className="order-header-right">
                    <span className="order-total">${Number(order.totalAmount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    <span className={`badge ${STATUS_BADGE[order.status] || 'badge-muted'}`}>{order.status}</span>
                    <span className="order-expand">{expanded === order.id ? '▲' : '▼'}</span>
                  </div>
                </div>

                {expanded === order.id && (
                  <div className="order-body">
                    <div className="order-items">
                      {(order.items || []).map(item => (
                        <div key={item.id} className="order-item-row">
                          <img
                            src={item.productImageUrl || 'https://via.placeholder.com/56x44?text=LOKA'}
                            alt={item.productName}
                            className="order-item-img"
                            onError={e => { e.target.src = 'https://via.placeholder.com/56x44?text=LOKA'; }}
                          />
                          <div className="order-item-details">
                            <span className="order-item-name">{item.productName}</span>
                            <span className="order-item-qty">Qty: {item.quantity}</span>
                          </div>
                          <div className="order-item-price">
                            ${Number(item.subtotal).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.shippingAddress && (
                      <div className="order-address">
                        <span className="order-address-label">Ship to:</span>
                        <span>{order.shippingAddress}</span>
                      </div>
                    )}

                    {(order.status === 'PENDING' || order.status === 'CONFIRMED') && (
                      <div className="order-actions">
                        <button
                          className="btn btn-danger"
                          style={{ fontSize: '0.8rem', padding: '10px 20px' }}
                          onClick={() => handleCancel(order.id)}
                          disabled={cancelling === order.id}
                        >
                          {cancelling === order.id ? 'Cancelling...' : 'Cancel Order'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
