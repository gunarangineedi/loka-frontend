import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    productApi.getById(id)
      .then(res => setProduct(res.data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = async () => {
    if (!isLoggedIn) { navigate('/login'); return; }
    setError('');
    try {
      setAdding(true);
      await addToCart(product.id, qty);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (e) {
      setError('Failed to add to cart. Please try again.');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div style={{ padding: '60px 0 80px' }}>
      <div className="container">
        <div style={{ marginBottom: 32, fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          <Link to="/">Home</Link> &nbsp;/&nbsp;
          <Link to="/products">Collections</Link> &nbsp;/&nbsp;
          <span style={{ color: 'var(--color-text)' }}>{product.name}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          {/* Image */}
          <div style={{ borderRadius: 4, overflow: 'hidden', border: '1px solid var(--color-border)' }}>
            <img
              src={product.imageUrl || 'https://via.placeholder.com/600x500?text=LOKA'}
              alt={product.name}
              style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
              onError={e => { e.target.src = 'https://via.placeholder.com/600x500?text=LOKA'; }}
            />
          </div>

          {/* Info */}
          <div>
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 12 }}>
              {product.category}
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: 20, lineHeight: 1.2 }}>
              {product.name}
            </h1>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 600 }}>
                ${Number(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              {product.originalPrice && (
                <>
                  <span style={{ color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
                    ${Number(product.originalPrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="badge badge-gold">Save {discount}%</span>
                </>
              )}
            </div>

            <hr className="divider" />

            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: 28 }}>
              {product.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <span>Stock:</span>
              <span className={`badge ${product.stockQuantity > 0 ? 'badge-success' : 'badge-error'}`}>
                {product.stockQuantity > 0 ? `${product.stockQuantity} available` : 'Out of Stock'}
              </span>
            </div>

            {product.stockQuantity > 0 && (
              <>
                <hr className="divider" />
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                  <label style={{ fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Qty:</label>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: 4 }}>
                    <button style={{ width: 36, height: 36, background: 'none', color: 'var(--color-text)', fontSize: '1.2rem', cursor: 'pointer' }}
                      onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                    <span style={{ width: 40, textAlign: 'center' }}>{qty}</span>
                    <button style={{ width: 36, height: 36, background: 'none', color: 'var(--color-text)', fontSize: '1.2rem', cursor: 'pointer' }}
                      onClick={() => setQty(q => Math.min(product.stockQuantity, q + 1))}>+</button>
                  </div>
                </div>

                {error && <p className="error-msg" style={{ marginBottom: 12 }}>{error}</p>}

                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    onClick={handleAddToCart}
                    disabled={adding}
                  >
                    {adding ? 'Adding...' : added ? '✓ Added to Cart' : 'Add to Cart'}
                  </button>
                  {added && (
                    <Link to="/cart" className="btn btn-outline">View Cart</Link>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
