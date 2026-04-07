import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, isAdmin, isLoggedIn } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-loka">LOKA</span>
          <span className="brand-tagline">Luxury</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/') && location.pathname === '/' ? 'nav-link active' : 'nav-link'} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" className={isActive('/products') ? 'nav-link active' : 'nav-link'} onClick={() => setMenuOpen(false)}>Collections</Link>
          {isLoggedIn && (
            <Link to="/orders" className={isActive('/orders') ? 'nav-link active' : 'nav-link'} onClick={() => setMenuOpen(false)}>My Orders</Link>
          )}
          {isAdmin && (
            <Link to="/admin/products" className={isActive('/admin') ? 'nav-link active nav-link-admin' : 'nav-link nav-link-admin'} onClick={() => setMenuOpen(false)}>Admin</Link>
          )}
        </div>

        <div className="navbar-actions">
          {isLoggedIn && (
            <Link to="/cart" className="cart-btn" title="Cart">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cart.totalItems > 0 && <span className="cart-badge">{cart.totalItems}</span>}
            </Link>
          )}

          {isLoggedIn ? (
            <div className="user-menu">
              <span className="user-name">{user.name}</span>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
