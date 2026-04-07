import React, { useEffect, useState } from 'react';
import { productApi } from '../services/api';
import './AdminProducts.css';

const EMPTY_FORM = {
  name: '', description: '', price: '', originalPrice: '',
  category: '', imageUrl: '', stockQuantity: '10', featured: false,
};

const CATEGORIES = ['Jewelry', 'Watches', 'Bags', 'Accessories', 'Clothing', 'Shoes'];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await productApi.getAll();
      setProducts(res.data);
    } catch (e) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!form.name.trim() || !form.price) { setError('Name and price are required'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        originalPrice: form.originalPrice ? parseFloat(form.originalPrice) : null,
        stockQuantity: parseInt(form.stockQuantity) || 0,
      };
      const res = await productApi.create(payload);
      setProducts(prev => [res.data, ...prev]);
      setForm(EMPTY_FORM);
      setShowForm(false);
      setSuccess('Product added successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (e) {
      setError(e.response?.data?.name || e.response?.data?.error || 'Failed to add product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove "${name}" from the collection?`)) return;
    setDeleting(id); setError(''); setSuccess('');
    try {
      await productApi.delete(id);
      setProducts(prev => prev.filter(p => p.id !== id));
      setSuccess('Product removed successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to remove product');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div style={{ padding: '60px 0 80px' }}>
      <div className="container">
        <div className="admin-header">
          <div>
            <h1 className="page-title">Product Management</h1>
            <p className="page-subtitle">{products.length} products in collection</p>
          </div>
          <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setError(''); }}>
            {showForm ? '✕ Cancel' : '+ Add Product'}
          </button>
        </div>

        {error && <div className="error-msg" style={{ marginBottom: 16, padding: '12px 16px', background: 'rgba(224,92,92,0.1)', borderRadius: 4 }}>{error}</div>}
        {success && <div className="success-msg" style={{ marginBottom: 16, padding: '12px 16px', background: 'rgba(92,184,92,0.1)', borderRadius: 4 }}>{success}</div>}

        {/* Add Product Form */}
        {showForm && (
          <div className="admin-form-card">
            <h2 className="admin-form-title">New Product</h2>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-form-row">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Cashmere Scarf" required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option value="">Select category</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Product description..." />
              </div>

              <div className="admin-form-row">
                <div className="form-group">
                  <label>Price ($) *</label>
                  <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="0.00" step="0.01" min="0.01" required />
                </div>
                <div className="form-group">
                  <label>Original Price ($)</label>
                  <input type="number" name="originalPrice" value={form.originalPrice} onChange={handleChange} placeholder="For discount display" step="0.01" min="0" />
                </div>
                <div className="form-group">
                  <label>Stock Quantity</label>
                  <input type="number" name="stockQuantity" value={form.stockQuantity} onChange={handleChange} min="0" />
                </div>
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
              </div>

              <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <input type="checkbox" name="featured" id="featured" checked={form.featured} onChange={handleChange} style={{ width: 'auto' }} />
                <label htmlFor="featured" style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--color-text)' }}>Mark as featured product</label>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-outline" onClick={() => { setShowForm(false); setForm(EMPTY_FORM); }}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div className="admin-product-cell">
                        <img
                          src={p.imageUrl || 'https://via.placeholder.com/48x40?text=?'}
                          alt={p.name}
                          className="admin-product-img"
                          onError={e => { e.target.src = 'https://via.placeholder.com/48x40?text=?'; }}
                        />
                        <span className="admin-product-name">{p.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-muted">{p.category || '—'}</span></td>
                    <td>${Number(p.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td>{p.stockQuantity}</td>
                    <td>{p.featured ? <span className="badge badge-gold">Yes</span> : <span style={{ color: 'var(--color-text-muted)' }}>No</span>}</td>
                    <td>
                      <button
                        className="btn btn-danger"
                        style={{ fontSize: '0.75rem', padding: '8px 16px' }}
                        onClick={() => handleDelete(p.id, p.name)}
                        disabled={deleting === p.id}
                      >
                        {deleting === p.id ? 'Removing...' : 'Remove'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
