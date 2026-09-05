import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  Clock, 
  ChevronRight, 
  RotateCcw, 
  XCircle, 
  FileText,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const STATUS_TABS = ['All', 'In Progress', 'Delivered', 'Cancelled', 'Returned'];

const OrderHistoryPage = () => {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
          }
        });
        const data = await res.json();
        if (data.success) {
          setOrders(data.orders || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center space-x-1"><CheckCircle2 className="w-3 h-3" /><span>Delivered</span></span>;
      case 'Shipped':
      case 'Out for Delivery':
        return <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold flex items-center space-x-1"><Truck className="w-3 h-3" /><span>{status}</span></span>;
      case 'Cancelled':
        return <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold flex items-center space-x-1"><XCircle className="w-3 h-3" /><span>Cancelled</span></span>;
      case 'Return Requested':
      case 'Return Approved':
      case 'Returned':
        return <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold flex items-center space-x-1"><RotateCcw className="w-3 h-3" /><span>{status}</span></span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold flex items-center space-x-1"><Clock className="w-3 h-3" /><span>{status}</span></span>;
    }
  };

  const filteredOrders = orders.filter(o => {
    // Tab filter
    if (activeTab === 'In Progress') {
      if (!['Order Placed', 'Payment Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery'].includes(o.orderStatus)) return false;
    } else if (activeTab === 'Delivered') {
      if (o.orderStatus !== 'Delivered') return false;
    } else if (activeTab === 'Cancelled') {
      if (o.orderStatus !== 'Cancelled') return false;
    } else if (activeTab === 'Returned') {
      if (!['Return Requested', 'Return Approved', 'Returned'].includes(o.orderStatus)) return false;
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchNumber = o.orderNumber.toLowerCase().includes(q);
      const matchProduct = o.items.some(it => it.title.toLowerCase().includes(q));
      if (!matchNumber && !matchProduct) return false;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Orders</h1>
          <p className="text-xs text-slate-500 font-medium">Track active deliveries, download tax invoices & manage returns</p>
        </div>

        {/* Search orders */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search by Order ID or Product..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full p-2 pl-8 border rounded-lg text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 overflow-x-auto pb-1">
        {STATUS_TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-bold whitespace-nowrap rounded-t-lg transition border-b-2 -mb-1 ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="py-12 text-center text-slate-500 text-xs">Loading orders...</div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border shadow-sm max-w-md mx-auto">
          <Package className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="font-bold text-sm text-slate-800 mb-1">No orders found</h3>
          <p className="text-xs text-slate-500 mb-4">You haven't placed any orders in this category yet.</p>
          <Link to="/products" className="bg-blue-600 text-white font-bold text-xs px-5 py-2 rounded-lg">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const orderId = order._id || order.id;
            return (
              <div
                key={orderId}
                className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4 hover:shadow-md transition"
              >
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-black text-slate-900 text-sm">{order.orderNumber}</span>
                    {getStatusBadge(order.orderStatus)}
                  </div>
                  <div className="text-slate-500 font-medium">
                    Placed on: <b>{new Date(order.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</b>
                  </div>
                </div>

                {/* Items preview */}
                <div className="divide-y divide-slate-100">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-3">
                        <img src={item.image} alt={item.title} className="w-14 h-14 object-cover rounded border" />
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1 max-w-md">{item.title}</p>
                          <p className="text-slate-500">Qty: {item.quantity} {item.size ? `| Size: ${item.size}` : ''}</p>
                          <span className="font-black text-slate-900">₹{item.price?.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs">
                  <div className="text-slate-600 font-medium">
                    Total Amount: <b className="text-slate-900 text-sm">₹{order.pricing?.total?.toLocaleString('en-IN')}</b> ({order.paymentMethod})
                  </div>

                  <div className="flex items-center space-x-3">
                    <Link
                      to={`/orders/${orderId}/track`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition flex items-center space-x-1.5 shadow-sm"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Track Shipment</span>
                    </Link>

                    <Link
                      to={`/orders/${orderId}`}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
