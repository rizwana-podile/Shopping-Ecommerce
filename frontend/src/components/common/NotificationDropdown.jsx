import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext';
import { Bell, Check, Trash2, ExternalLink, Package, Tag, AlertCircle, Sparkles } from 'lucide-react';

const NotificationDropdown = ({ isOpen, onClose }) => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    };
    const handleEscape = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'order_placed':
      case 'order_packed':
      case 'order_shipped':
      case 'order_out_for_delivery':
      case 'order_delivered':
        return <Package className="w-5 h-5 text-blue-600" />;
      case 'coupon_available':
      case 'price_drop':
        return <Tag className="w-5 h-5 text-amber-500" />;
      case 'payment_failed':
      case 'order_cancelled':
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'welcome':
      default:
        return <Sparkles className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 mt-3 w-96 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150"
    >
      <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-slate-700" />
          <h3 className="font-semibold text-slate-900 text-sm">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-1.5 py-0.5 text-xs font-bold bg-blue-600 text-white rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
        {notifications.length === 0 ? (
          <div className="py-8 text-center text-slate-400">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No notifications yet</p>
          </div>
        ) : (
          notifications.slice(0, 5).map((n) => {
            const notifId = n._id || n.id;
            return (
              <div
                key={notifId}
                className={`p-3.5 transition flex items-start space-x-3 hover:bg-slate-50 ${
                  !n.read ? 'bg-blue-50/50' : ''
                }`}
              >
                <div className="mt-0.5 p-2 rounded-lg bg-slate-100 flex-shrink-0">
                  {getIcon(n.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-semibold text-slate-900 truncate">{n.title}</h4>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">
                      {n.createdAt && !Number.isNaN(new Date(n.createdAt).getTime()) ? new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{n.message}</p>
                  <div className="mt-2 flex items-center space-x-3 text-[11px]">
                    {n.link && (
                      <Link
                        to={n.link}
                        onClick={() => {
                          markAsRead(notifId);
                          onClose();
                        }}
                        className="text-blue-600 font-medium hover:underline inline-flex items-center space-x-1"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                    {!n.read && (
                      <button
                        onClick={() => markAsRead(notifId)}
                        className="text-slate-500 hover:text-slate-800"
                      >
                        Mark as read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notifId)}
                      className="text-slate-400 hover:text-rose-600 ml-auto"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="p-2.5 bg-slate-50 border-t border-slate-200 text-center">
        <Link
          to="/notifications"
          onClick={onClose}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
        >
          View All Notifications ({notifications.length})
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;
