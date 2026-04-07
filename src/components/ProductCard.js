import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product, onDelete }) {
  const { isLoggedIn, isAdmin } = useAuth();
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) { window.location.href = '/login'; return; }
    try {
      setAdding(true);
      await addToCart(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-img-wrap">
        <img
          src={product.imageUrl || 'https://via.placeholder.com/400x300?text=LOKA'}
          alt={product.name}
          className="product-card-img"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=LOKA'; }}
        />
        {discount && <span className="product-discount">-{discount}%</span>}
        {product.featured && <span className="product-featured">Featured</span>}
      </Link>

      <div className="product-card-body">
        <div className="product-category">{product.category}</div>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <div className="product-pricing">
          <span className="product-price">${Number(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          {product.originalPrice && (
            <span className="product-original-price">${Number(product.originalPrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          )}
        </div>

        <div className="product-card-actions">
          {isAdmin ? (
            <button className="btn btn-danger" style={{ width: '100%' }} onClick={() => onDelete && onDelete(product.id)}>
              Remove Product
            </button>
          ) : (
            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleAddToCart}
              disabled={adding || product.stockQuantity === 0}
            >
              {adding ? 'Adding...' : added ? '✓ Added' : product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
