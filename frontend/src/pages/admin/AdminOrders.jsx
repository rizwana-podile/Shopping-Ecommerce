import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Truck, 
  Search, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ORDER_STATUSES = [
  'Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled'
];

const AdminOrders = () => {
  const { addToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  // Status update modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('Packed');
  const [carrier, setCarrier] = useState('SphereLogistics Express');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [note, setNote] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/orders', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}` }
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

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOpenStatusModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.orderStatus === 'Order Placed' ? 'Processing' : order.orderStatus);
    setCarrier(order.trackingInfo?.carrier || 'SphereLogistics Express');
    setTrackingNumber(order.trackingInfo?.trackingNumber || 'SPH-' + Math.floor(10000000 + Math.random() * 90000000));
    setNote('');
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setUpdating(true);

    try {
      const res = await fetch(`/api/admin/orders/${selectedOrder._id || selectedOrder.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({
          status: newStatus,
          carrier,
          trackingNumber,
          note
        })
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => (o._id || o.id) === (selectedOrder._id || selectedOrder.id) ? data.order : o));
        setSelectedOrder(null);
        addToast(`Order updated to "${newStatus}" and customer notified!`, 'success');
      } else {
        addToast(data.message, 'error');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setUpdating(false);
    }
  };

  const filteredOrders = orders.filter(o => {
    if (statusFilter !== 'all' && o.orderStatus.toLowerCase() !== statusFilter.toLowerCase()) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchNum = o.orderNumber.toLowerCase().includes(q);
      const matchCustomer = o.customerName.toLowerCase().includes(q) || o.customerEmail.toLowerCase().includes(q);
      if (!matchNum && !matchCustomer) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Fulfillment & Orders Control</h1>
          <p className="text-xs text-slate-500 font-medium">Update logistics milestones, assign AWB courier codes and trigger notifications</p>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search Order ID, Customer Name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full p-2 pl-8 border rounded-lg"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>

        <div className="flex items-center space-x-2">
          <span className="font-bold text-slate-600">Status:</span>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="p-2 border rounded-lg bg-white font-medium"
          >
            <option value="all">All Statuses ({orders.length})</option>
            <option value="Order Placed">Order Placed</option>
            <option value="Processing">Processing</option>
            <option value="Packed">Packed</option>
            <option value="Shipped">Shipped</option>
            <option value="Out for Delivery">Out for Delivery</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                <th className="p-3.5">Order ID & Date</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Items</th>
                <th className="p-3.5 text-right">Amount / Mode</th>
                <th className="p-3.5 text-center">Fulfillment Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map(order => {
                const orderId = order._id || order.id;
                return (
                  <tr key={orderId} className="hover:bg-slate-50 transition">
                    <td className="p-3.5">
                      <span className="font-mono font-black text-slate-900 text-sm block">{order.orderNumber}</span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-bold text-slate-900 block">{order.customerName}</span>
                      <span className="text-[11px] text-slate-500 block">{order.customerEmail}</span>
                      <span className="text-[10px] text-slate-400">{order.shippingAddress?.city}, {order.shippingAddress?.state}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-bold text-slate-800">{order.items?.length} items</span>
                      <span className="text-[10px] text-slate-400 block truncate max-w-xs">
                        {order.items?.[0]?.title}
                      </span>
                    </td>
                    <td className="p-3.5 text-right font-black text-slate-900">
                      ₹{order.pricing?.total?.toLocaleString('en-IN')}
                      <span className="text-[10px] text-slate-500 font-semibold block uppercase">
                        {order.paymentMethod} ({order.paymentStatus})
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        order.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                        order.orderStatus === 'Shipped' || order.orderStatus === 'Out for Delivery' ? 'bg-blue-100 text-blue-800' :
                        order.orderStatus === 'Cancelled' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-2">
                      <button
                        onClick={() => handleOpenStatusModal(order)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition text-xs shadow-sm"
                      >
                        Update Status
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* UPDATE STATUS MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleUpdateStatus} className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="text-sm font-bold text-slate-900">
                Update Order #{selectedOrder.orderNumber}
              </h3>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">New Milestone Status *</label>
              <select
                value={newStatus}
                onChange={e => setNewStatus(e.target.value)}
                className="w-full p-2.5 border rounded-lg bg-slate-50 font-bold"
              >
                {ORDER_STATUSES.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Assigned Carrier / Delivery Partner</label>
              <input
                type="text"
                value={carrier}
                onChange={e => setCarrier(e.target.value)}
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Tracking Number / AWB Code</label>
              <input
                type="text"
                value={trackingNumber}
                onChange={e => setTrackingNumber(e.target.value)}
                className="w-full p-2 border rounded-lg font-mono font-bold text-blue-600"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Internal Note / Customer Description</label>
              <textarea
                rows={2}
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="e.g. Package dispatched from Mumbai fulfillment center"
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div className="p-3 bg-amber-50 rounded-lg text-[11px] text-amber-900 space-y-0.5">
              <p className="font-bold">Automated Customer Notification</p>
              <p>Updating this status will instantly trigger an in-app notification and update the customer's visual tracking timeline.</p>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 bg-slate-100 rounded-lg font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updating}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 font-bold text-white rounded-lg shadow"
              >
                {updating ? 'Saving...' : 'Update & Notify Customer'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
