import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const safeGetToken = () => { try { return localStorage.getItem('shopsphere_token') || null; } catch { return null; } };
  const safeRemoveToken = () => { try { safeRemoveToken(); } catch { /* ignore */ } };
  const parseJsonSafe = async (res) => { try { return await res.json(); } catch { return {}; } };
  const [token, setToken] = useState(safeGetToken);
  const [loading, setLoading] = useState(true);

  // Fetch current user if token exists
  const fetchCurrentUser = useCallback(async (jwtToken) => {
    try {
      const res = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${jwtToken || token}`
        }
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.success && data.user) {
        setUser(data.user);
      } else {
        // Token invalid
        localStorage.removeItem('shopsphere_token');
        setToken(null);
        setUser(null);
      }
    } catch (err) {
      console.error('Error fetching user:', err);
      localStorage.removeItem('shopsphere_token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchCurrentUser(token);
    } else {
      setLoading(false);
    }
  }, [token, fetchCurrentUser]);

  const login = async (email, password) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Login failed');
    }

    localStorage.setItem('shopsphere_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const register = async (userData) => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Registration failed');
    }

    localStorage.setItem('shopsphere_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('shopsphere_token');
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    const res = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(profileData)
    });
    const data = await res.json();
    if (data.success && data.user) {
      setUser(data.user);
    }
    return data;
  };

  const addAddress = async (address) => {
    const res = await fetch('/api/auth/addresses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(address)
    });
    const data = await res.json();
    if (data.success) {
      setUser(prev => ({ ...prev, addresses: data.addresses }));
    }
    return data;
  };

  const updateAddress = async (id, address) => {
    const res = await fetch(`/api/auth/addresses/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(address)
    });
    const data = await res.json();
    if (data.success) {
      setUser(prev => ({ ...prev, addresses: data.addresses }));
    }
    return data;
  };

  const deleteAddress = async (id) => {
    const res = await fetch(`/api/auth/addresses/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await res.json();
    if (data.success) {
      setUser(prev => ({ ...prev, addresses: data.addresses }));
    }
    return data;
  };

  const setDefaultAddress = async (id) => {
    const res = await fetch(`/api/auth/addresses/${id}/default`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await res.json();
    if (data.success) {
      setUser(prev => ({ ...prev, addresses: data.addresses }));
    }
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        isAuthenticated: !!user,
        role: user ? user.role : 'guest'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
