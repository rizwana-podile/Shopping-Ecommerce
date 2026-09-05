import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check, Trash2, ExternalLink, Package, Tag, AlertCircle, Sparkles } from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

const NotificationsPage = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-16 text-center">
        <h2 className="text-xl font-bold">Please log in to view notifications</h2>
        <Link to="/login" className="text-xs font-bold text-blue-600 hover:underline mt-2 block">Login</Link>
      </div>
    );
  }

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
      default:
        return <Sparkles className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Notification Center</h1>
          <p className="text-xs text-slate-500">Real-time alerts for orders, payments, shipments, and discounts</p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-bold transition flex items-center space-x-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-slate-200 divide-y divide-slate-100 overflow-hidden">
        {notifications.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <h3 className="text-sm font-bold text-slate-700">All caught up!</h3>
            <p className="text-xs text-slate-400">No notifications at the moment.</p>
          </div>
        ) : (
          notifications.map((n) => {
            const notifId = n._id || n.id;
            return (
              <div
                key={notifId}
                className={`p-4 transition flex items-start space-x-4 hover:bg-slate-50 ${
                  !n.read ? 'bg-blue-50/40' : ''
                }`}
              >
                <div className="mt-1 p-2.5 rounded-xl bg-slate-100 flex-shrink-0">
                  {getIcon(n.type)}
                </div>

                <div className="flex-1 min-w-0 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-slate-900 text-sm">{n.title}</h3>
                    <span className="text-[11px] text-slate-400">
                      {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}, {new Date(n.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">{n.message}</p>

                  <div className="mt-2.5 flex items-center space-x-3 text-xs">
                    {n.link && (
                      <Link
                        to={n.link}
                        onClick={() => markAsRead(notifId)}
                        className="text-blue-600 font-bold hover:underline inline-flex items-center space-x-1"
                      >
                        <span>View Details</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    {!n.read && (
                      <button
                        onClick={() => markAsRead(notifId)}
                        className="text-slate-500 hover:text-slate-900 font-semibold"
                      >
                        Mark as read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notifId)}
                      className="text-slate-400 hover:text-rose-600 ml-auto"
                      title="Delete notification"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
