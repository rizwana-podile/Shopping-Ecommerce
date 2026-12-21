import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const WishlistContext = createContext();

const parseJsonSafe = async (res) => {
  const contentType = res.headers?.get?.('content-type') || '';
  if (!contentType.includes('application/json')) return {};
  try {
    return await res.json();
  } catch {
    return {};
  }
};

export const WishlistProvider = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!token) {
      setWishlist([]);
      return;
    }
    try {
      setLoading(true);
      const res = await fetch('/api/wishlist', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.success && Array.isArray(data.wishlist)) {
        setWishlist(data.wishlist);
      }
    } catch (err) {
      console.error('Error fetching wishlist:', err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isInWishlist = (productId) => {
    if (!productId) return false;
    return wishlist.some(item => item && (item.productId === productId || item._id === productId));
  };

  const toggleWishlist = async (product) => {
    if (!isAuthenticated) {
      addToast('Please log in to manage your wishlist', 'warning');
      return;
    }

    const prodId = product?._id || product?.id || product?.productId;
    if (!prodId) {
      addToast('Unable to update wishlist for this item', 'error');
      return;
    }
    const exists = isInWishlist(prodId);

    if (exists) {
      try {
        const res = await fetch(`/api/wishlist/${encodeURIComponent(prodId)}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await parseJsonSafe(res);
        if (res.ok && data.success && Array.isArray(data.wishlist)) {
          setWishlist(data.wishlist);
          addToast('Removed from Wishlist', 'info');
        } else {
          addToast(data.message || 'Failed to remove item from wishlist', 'error');
        }
      } catch (err) {
        addToast(err.message, 'error');
      }
    } else {
      try {
        const res = await fetch('/api/wishlist', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ productId: prodId })
        });
        const data = await parseJsonSafe(res);
        if (res.ok && data.success && Array.isArray(data.wishlist)) {
          setWishlist(data.wishlist);
          addToast('Saved to Wishlist ❤️', 'success');
        } else {
          addToast(data.message || 'Failed to save item to wishlist', 'error');
        }
      } catch (err) {
        addToast(err.message, 'error');
      }
    }
  };

  const removeFromWishlist = async (productId) => {
    if (!productId) return;
    try {
      const res = await fetch(`/api/wishlist/${encodeURIComponent(productId)}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.success && Array.isArray(data.wishlist)) {
        setWishlist(data.wishlist);
        addToast('Removed from Wishlist', 'info');
      } else {
        addToast(data.message || 'Failed to remove item from wishlist', 'error');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        wishlistCount: wishlist.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        refreshWishlist: fetchWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
};
