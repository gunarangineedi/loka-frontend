import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const CATEGORIES = ['Jewelry', 'Watches', 'Bags', 'Accessories', 'Clothing', 'Shoes'];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi.getAll({ featured: true })
      .then(res => setFeatured(res.data.slice(0, 4)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content container">
          <p className="hero-eyebrow">New Collection 2024</p>
          <h1 className="hero-title">Timeless Luxury,<br />Crafted for You</h1>
          <p className="hero-subtitle">Discover curated pieces that embody elegance and enduring quality.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">Explore Collections</Link>
            <Link to="/products?featured=true" className="btn btn-outline">Featured Items</Link>
          </div>
        </div>
        <div className="hero-overlay" />
      </section>

      {/* Categories */}
      <section className="section container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {CATEGORIES.map(cat => (
            <Link key={cat} to={`/products?category=${cat}`} className="category-chip">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="section container">
        <h2 className="section-title">Featured Pieces</h2>
        <p className="section-subtitle">Hand-selected for their exceptional craftsmanship</p>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link to="/products" className="btn btn-outline">View All Collections</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: 16 }}>
            The LOKA Promise
          </h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: 560, margin: '0 auto 32px', lineHeight: 1.8 }}>
            Every piece in our collection is hand-selected for quality, authenticity, and timeless beauty.
            We stand behind every product with our quality guarantee.
          </p>
          <Link to="/register" className="btn btn-primary">Join LOKA Today</Link>
        </div>
      </section>
    </div>
  );
}
