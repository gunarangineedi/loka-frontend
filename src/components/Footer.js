import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-surface)',
      padding: '48px 0 24px'
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--color-gold)', letterSpacing: '0.15em', marginBottom: 8 }}>LOKA</div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', lineHeight: 1.8 }}>
              Curated luxury for the discerning individual. Timeless elegance, uncompromising quality.
            </p>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 16 }}>Shop</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link to="/products" style={{ color: 'var(--color-text)', fontSize: '0.875rem' }}>All Collections</Link>
              <Link to="/products?category=Jewelry" style={{ color: 'var(--color-text)', fontSize: '0.875rem' }}>Jewelry</Link>
              <Link to="/products?category=Watches" style={{ color: 'var(--color-text)', fontSize: '0.875rem' }}>Watches</Link>
              <Link to="/products?category=Bags" style={{ color: 'var(--color-text)', fontSize: '0.875rem' }}>Bags</Link>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 16 }}>Account</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link to="/login" style={{ color: 'var(--color-text)', fontSize: '0.875rem' }}>Login</Link>
              <Link to="/register" style={{ color: 'var(--color-text)', fontSize: '0.875rem' }}>Register</Link>
              <Link to="/orders" style={{ color: 'var(--color-text)', fontSize: '0.875rem' }}>My Orders</Link>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 24, textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
          © {new Date().getFullYear()} LOKA Luxury. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
