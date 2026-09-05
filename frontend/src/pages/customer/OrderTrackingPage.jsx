import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Truck, 
  Package, 
  MapPin, 
  ShieldCheck, 
  ArrowLeft,
  Phone,
  User,
  AlertTriangle
} from 'lucide-react';

const STAGES = [
  { key: 'Order Placed', label: 'Order Confirmed', icon: Package },
  { key: 'Payment Confirmed', label: 'Payment Verified', icon: ShieldCheck },
  { key: 'Processing', label: 'In QC & Processing', icon: Clock },
  { key: 'Packed', label: 'Packed in Warehouse', icon: Package },
  { key: 'Shipped', label: 'Dispatched with Courier', icon: Truck },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: Truck },
  { key: 'Delivered', label: 'Delivered', icon: CheckCircle2 }
];

const OrderTrackingPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${id}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
          }
        });
        const data = await res.json();
        if (data.success) {
          setOrder(data.order);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
    // Auto-refresh tracking status every 10 seconds
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
    return (
      <div className="py-20 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center">
        <h2 className="text-xl font-bold">Order Not Found</h2>
        <Link to="/orders" className="text-blue-600 hover:underline text-xs mt-2 block">Back to Orders</Link>
      </div>
    );
  }

  // Determine active stage index
  const currentStageIndex = STAGES.findIndex(s => s.key === order.orderStatus);
  const isCancelled = order.orderStatus === 'Cancelled';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Back button */}
      <Link to={`/orders/${id}`} className="inline-flex items-center space-x-1 text-xs font-bold text-blue-600 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Order Details</span>
      </Link>

      {/* Main Tracking Card */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card border border-slate-200 space-y-8">
        {/* Tracking Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase text-slate-400">Shipment Status</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">
              {order.orderStatus}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Order ID: <b className="font-mono text-slate-800">{order.orderNumber}</b> | AWB: <b className="font-mono text-blue-600">{order.trackingInfo?.trackingNumber}</b>
            </p>
          </div>

          <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 text-right">
            <span className="text-[11px] font-bold text-blue-800 uppercase block">Expected Delivery</span>
            <span className="text-sm font-black text-blue-900">
              {order.trackingInfo?.estimatedDelivery || 'Within 3-4 Days'}
            </span>
            <p className="text-[10px] text-blue-600">Carrier: {order.trackingInfo?.carrier}</p>
          </div>
        </div>

        {/* CANCELLATION NOTICE IF APPLICABLE */}
        {isCancelled && (
          <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 flex items-start space-x-3 text-rose-900 text-xs">
            <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Order Cancelled</p>
              <p className="mt-1 leading-relaxed">
                This shipment was cancelled. If you already made a payment, a full refund of ₹{order.pricing?.total} has been initiated to your original payment method.
              </p>
            </div>
          </div>
        )}

        {/* VISUAL 6-STAGE PROGRESS TIMELINE */}
        {!isCancelled && (
          <div className="py-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-8">
              Delivery Milestones
            </h2>

            {/* Desktop Horizontal Line Tracker */}
            <div className="hidden md:flex items-center justify-between relative mb-8">
              {/* Connector line */}
              <div className="absolute top-1/2 left-4 right-4 h-1 bg-slate-100 -translate-y-1/2 z-0" />
              <div
                className="absolute top-1/2 left-4 h-1 bg-emerald-500 -translate-y-1/2 z-0 transition-all duration-700"
                style={{
                  width: `${Math.max(0, Math.min(100, (currentStageIndex / (STAGES.length - 1)) * 100))}%`
                }}
              />

              {STAGES.map((st, idx) => {
                const isPassed = idx < currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                const Icon = st.icon;

                return (
                  <div key={idx} className="relative z-10 flex flex-col items-center text-center max-w-[90px]">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        isPassed
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : isCurrent
                          ? 'bg-blue-600 text-white ring-4 ring-blue-100 shadow-md scale-110'
                          : 'bg-white border-2 border-slate-200 text-slate-400'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <span
                      className={`text-[10px] font-bold mt-2 leading-tight ${
                        isCurrent ? 'text-blue-600' : isPassed ? 'text-slate-800' : 'text-slate-400'
                      }`}
                    >
                      {st.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Detailed Timeline Events list */}
            <div className="space-y-4 border-l-2 border-slate-200 ml-4 pl-6 relative">
              {(order.timeline || []).slice().reverse().map((event, idx) => (
                <div key={idx} className="relative text-xs space-y-1">
                  {/* Timeline dot */}
                  <div className={`absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full border-2 bg-white ${
                    idx === 0 ? 'border-blue-600 bg-blue-600' : 'border-slate-400'
                  }`} />
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-sm">{event.title}</span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })},{' '}
                      {new Date(event.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{event.description}</p>
                  <span className="text-[10px] text-slate-400">Updated by: {event.updatedBy}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Courier & Live Location Banner */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Current Live Location</p>
              <p className="text-slate-600">{order.trackingInfo?.liveLocation || 'In Transit to Hub'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Destination Address</p>
              <p className="text-slate-600 truncate">{order.shippingAddress?.street}, {order.shippingAddress?.city}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
