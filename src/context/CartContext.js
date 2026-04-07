import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cartApi } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isLoggedIn } = useAuth();
  const [cart, setCart] = useState({ items: [], totalAmount: 0, totalItems: 0 });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isLoggedIn) { setCart({ items: [], totalAmount: 0, totalItems: 0 }); return; }
    try {
      setLoading(true);
      const res = await cartApi.get();
      setCart(res.data);
    } catch (e) {
      console.error('Failed to fetch cart', e);
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    const res = await cartApi.add({ productId, quantity });
    setCart(res.data);
    return res.data;
  }, []);

  const updateItem = useCallback(async (itemId, quantity) => {
    const res = await cartApi.update(itemId, { quantity });
    setCart(res.data);
  }, []);

  const removeItem = useCallback(async (itemId) => {
    const res = await cartApi.remove(itemId);
    setCart(res.data);
  }, []);

  const clearLocalCart = useCallback(() => {
    setCart({ items: [], totalAmount: 0, totalItems: 0 });
  }, []);

  return (
    <CartContext.Provider value={{ cart, loading, fetchCart, addToCart, updateItem, removeItem, clearLocalCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
