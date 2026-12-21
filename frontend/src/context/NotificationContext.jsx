import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

const parseJsonSafe = async (res) => {
  const contentType = res.headers?.get?.('content-type') || '';
  if (!contentType.includes('application/json')) return {};
  try {
    return await res.json();
  } catch {
    return {};
  }
};

export const NotificationProvider = ({ children }) => {
  const { token } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = useCallback(async () => {
    if (!token) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    try {
      const res = await fetch('/api/notifications', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.success && Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
        setUnreadCount(Number.isFinite(data.unreadCount) ? Math.max(0, data.unreadCount) : 0);
      }
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  }, [token]);

  useEffect(() => {
    fetchNotifications();
    if (!token) return;

    const interval = setInterval(() => {
      fetchNotifications();
    }, 12000);

    return () => clearInterval(interval);
  }, [token, fetchNotifications]);

  const markAsRead = async (id) => {
    if (!id || !token) return;
    try {
      const res = await fetch(`/api/notifications/${encodeURIComponent(id)}/read`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.success) {
        setNotifications(prev =>
          prev.map(n => ((n._id || n.id) === id ? { ...n, read: true } : n))
        );
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const markAllAsRead = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/notifications/read-all', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.success) {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        setUnreadCount(0);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteNotification = async (id) => {
    if (!id || !token) return;
    try {
      const res = await fetch(`/api/notifications/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setNotifications(prev => prev.filter(n => (n._id || n.id) !== id));
        fetchNotifications();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        refreshNotifications: fetchNotifications
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};
