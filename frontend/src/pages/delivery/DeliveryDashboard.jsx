import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Truck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ArrowLeft, 
  ShieldCheck,
  Search,
  Navigation
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const DELIVERY_STATUS_OPTIONS = [
  'Picked Up',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Delivery Failed'
];

const DeliveryDashboard = () => {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [counts, setCounts] = useState({ total: 0, pending: 0, outForDelivery: 0, completed: 0 });
  const [loading, setLoading] = useState(true);

  // Status milestone modal
  const [activeOrder, setActiveOrder] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Out for Delivery');
  const [otpInput, setOtpInput] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchDeliveries = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/delivery/orders', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}` }
      });
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders || []);
        setCounts(data.counts || { total: 0, pending: 0, outForDelivery: 0, completed: 0 });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const handleUpdateMilestone = async (e) => {
    e.preventDefault();
    if (!activeOrder) return;

    if (selectedStatus === 'Delivered' && otpInput !== '1234') {
      addToast('Invalid Delivery OTP. For demo verification, enter OTP: 1234', 'error');
      return;
    }

    setUpdating(true);
    try {
      const res = await fetch(`/api/delivery/orders/${activeOrder._id || activeOrder.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({
          status: selectedStatus,
          otp: otpInput
        })
      });
      const data = await res.json();
      if (data.success) {
        setActiveOrder(null);
        setOtpInput('');
        fetchDeliveries();
        addToast(`Milestone updated to "${selectedStatus}"! Customer tracking notified.`, 'success');
      } else {
        addToast(data.message, 'error');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white p-6 rounded-2xl shadow-card border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-black text-slate-900">Courier Operations Hub</h1>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                  Active Dispatcher: {user?.name}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">SphereLogistics Real-Time Delivery Desk</p>
            </div>
          </div>

          <Link
            to="/"
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs transition flex items-center space-x-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Store</span>
          </Link>
        </div>

        {/* METRICS */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Assigned Shipments</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">{counts.total}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Pending Pickup</span>
            <span className="text-2xl font-black text-amber-600 mt-1 block">{counts.pending}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Out for Delivery</span>
            <span className="text-2xl font-black text-blue-600 mt-1 block">{counts.outForDelivery}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Delivered Today</span>
            <span className="text-2xl font-black text-emerald-600 mt-1 block">{counts.completed}</span>
          </div>
        </div>

        {/* SHIPMENT QUEUE */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden space-y-4 p-6">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Assigned Packages ({orders.length})
            </h2>
            <span className="text-xs text-slate-500">Live courier sync with customer timeline</span>
          </div>

          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-xs text-slate-400 py-10 text-center">No delivery assignments found in queue.</p>
            ) : (
              orders.map(order => (
                <div
                  key={order._id || order.id}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center space-x-3">
                      <span className="font-mono font-black text-slate-900 text-sm">{order.orderNumber}</span>
                      <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                        order.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                        order.orderStatus === 'Out for Delivery' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>

                    <p className="font-bold text-slate-900 text-sm">{order.customerName}</p>
                    <p className="text-slate-600 leading-relaxed max-w-lg flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span>{order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</span>
                    </p>
                    <p className="text-slate-600 flex items-center space-x-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span>Customer Contact: <b>{order.shippingAddress?.phone}</b></span>
                    </p>
                  </div>

                  {/* Payment & Action */}
                  <div className="flex flex-col md:items-end space-y-2">
                    <div className="text-right">
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Payment Collection</span>
                      <span className="text-base font-black text-slate-900">
                        ₹{order.pricing?.total?.toLocaleString('en-IN')}
                      </span>
                      <span className={`text-[11px] font-bold block ${
                        order.paymentMethod === 'COD' ? 'text-amber-700' : 'text-emerald-700'
                      }`}>
                        {order.paymentMethod === 'COD' ? 'Collect Cash / UPI on Delivery' : 'Prepaid (Do Not Collect)'}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setActiveOrder(order);
                        setSelectedStatus(order.orderStatus === 'Packed' ? 'Picked Up' : (order.orderStatus === 'Shipped' ? 'Out for Delivery' : 'Delivered'));
                        setOtpInput('');
                      }}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-sm transition active:scale-95"
                    >
                      Update Milestone
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* UPDATE MILESTONE MODAL */}
      {activeOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleUpdateMilestone} className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b pb-2">
              Update Milestone: #{activeOrder.orderNumber}
            </h3>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Select New Status</label>
              <select
                value={selectedStatus}
                onChange={e => setSelectedStatus(e.target.value)}
                className="w-full p-2.5 border rounded-lg bg-slate-50 font-bold"
              >
                {DELIVERY_STATUS_OPTIONS.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {/* OTP verification input when marking Delivered */}
            {selectedStatus === 'Delivered' && (
              <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 space-y-2">
                <label className="font-bold text-emerald-900 block">
                  Enter Delivery Confirmation OTP *
                </label>
                <input
                  type="text"
                  maxLength={4}
                  required
                  placeholder="Enter 4-digit OTP (Use: 1234)"
                  value={otpInput}
                  onChange={e => setOtpInput(e.target.value)}
                  className="w-full p-2 text-center text-base font-mono font-black border rounded-lg bg-white"
                />
                <p className="text-[10px] text-emerald-700 font-semibold">
                  For demonstration testing, customer's delivery PIN is: <b>1234</b>
                </p>
              </div>
            )}

            <div className="flex items-center justify-end space-x-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setActiveOrder(null)}
                className="px-4 py-2 bg-slate-100 rounded-lg font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updating}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 font-bold text-white rounded-lg shadow"
              >
                {updating ? 'Updating...' : 'Confirm Milestone'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default DeliveryDashboard;
