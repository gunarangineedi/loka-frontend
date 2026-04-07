import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
};

// ── Products ──────────────────────────────────────────
export const productApi = {
  getAll: (params) => api.get('/api/products', { params }),
  getById: (id) => api.get(`/api/products/${id}`),
  create: (data) => api.post('/api/products', data),
  delete: (id) => api.delete(`/api/products/${id}`),
};

// ── Cart ──────────────────────────────────────────────
export const cartApi = {
  get: () => api.get('/api/cart'),
  add: (data) => api.post('/api/cart', data),
  update: (itemId, data) => api.put(`/api/cart/${itemId}`, data),
  remove: (itemId) => api.delete(`/api/cart/${itemId}`),
};

// ── Orders ────────────────────────────────────────────
export const orderApi = {
  place: (data) => api.post('/api/orders', data),
  getAll: () => api.get('/api/orders'),
  getById: (id) => api.get(`/api/orders/${id}`),
  cancel: (id) => api.delete(`/api/orders/${id}`),
};

export default api;
