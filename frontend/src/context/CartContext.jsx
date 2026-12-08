import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import { validateCartQuantity, parseJsonSafe } from '../utils/cartValidation';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const { addToast } = useToast();

  const [cart, setCart] = useState({
    items: [],
    subtotal: 0,
    totalMrp: 0,
    mrpDiscount: 0,
    couponDiscount: 0,
    appliedCoupon: null,
    deliveryFee: 0,
    tax: 0,
    total: 0,
    couponCode: ''
  });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!token) {
      setCart({
        items: [],
        subtotal: 0,
        totalMrp: 0,
        mrpDiscount: 0,
        couponDiscount: 0,
        appliedCoupon: null,
        deliveryFee: 0,
        tax: 0,
        total: 0,
        couponCode: ''
      });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/cart', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const parsed = await parseJsonSafe(res);
      if (res.ok && parsed.ok && parsed.data?.success && parsed.data?.cart) {
        setCart(parsed.data.cart);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1, size = '', color = '') => {
    if (!isAuthenticated) {
      addToast('Please log in to add items to your cart', 'warning');
      return false;
    }

    const qtyCheck = validateCartQuantity(quantity);
    if (!qtyCheck.valid) {
      addToast(qtyCheck.error, 'warning');
      return false;
    }

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, quantity: qtyCheck.quantity, size, color })
      });
      const parsed = await parseJsonSafe(res);
      const data = parsed.data;
      if (!res.ok || !parsed.ok || !data?.success) {
        addToast(data?.message || 'Failed to add item', 'error');
        return false;
      }
      setCart(data.cart);
      addToast('Added to Cart!', 'success');
      return true;
    } catch (err) {
      addToast(err.message || 'Failed to add item', 'error');
      return false;
    }
  };

  const updateQuantity = async (productId, size, color, quantity) => {
    const qtyCheck = validateCartQuantity(quantity);
    if (!qtyCheck.valid) {
      addToast(qtyCheck.error, 'warning');
      return false;
    }

    try {
      const res = await fetch('/api/cart/item', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, size, color, quantity: qtyCheck.quantity })
      });
      const parsed = await parseJsonSafe(res);
      const data = parsed.data;
      if (!res.ok || !parsed.ok || !data?.success) {
        addToast(data?.message || 'Failed to update quantity', 'error');
        return false;
      }
      setCart(data.cart);
      return true;
    } catch (err) {
      addToast(err.message || 'Failed to update quantity', 'error');
      return false;
    }
  };

  const removeFromCart = async (productId, size, color) => {
    try {
      const res = await fetch('/api/cart/item', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, size, color })
      });
      const data = await res.json();
      if (data.success) {
        setCart(data.cart);
        addToast('Item removed from cart', 'info');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const applyCoupon = async (couponCode) => {
    try {
      const res = await fetch('/api/cart/coupon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ couponCode })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        addToast(data.message || 'Invalid coupon code', 'error');
        return false;
      }
      setCart(data.cart);
      addToast(data.message, 'success');
      return true;
    } catch (err) {
      addToast(err.message, 'error');
      return false;
    }
  };

  const removeCoupon = async () => {
    try {
      const res = await fetch('/api/cart/coupon', {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setCart(data.cart);
        addToast('Coupon removed', 'info');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const clearCart = async () => {
    try {
      await fetch('/api/cart', {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setCart({
        items: [],
        subtotal: 0,
        totalMrp: 0,
        mrpDiscount: 0,
        couponDiscount: 0,
        appliedCoupon: null,
        deliveryFee: 0,
        tax: 0,
        total: 0,
        couponCode: ''
      });
    } catch (err) {
      console.error(err);
    }
  };

  const totalItemsCount = (cart.items || []).reduce((sum, i) => sum + (i.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        totalItemsCount,
        addToCart,
        updateQuantity,
        removeFromCart,
        applyCoupon,
        removeCoupon,
        clearCart,
        refreshCart: fetchCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
