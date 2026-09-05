import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  MapPin, 
  CreditCard, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  RotateCcw, 
  XCircle, 
  FileText,
  HelpCircle,
  ArrowLeft
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const RETURN_REASONS = [
  'Size or fit issue',
  'Damaged or defective product',
  'Wrong item delivered',
  'Quality not as expected',
  'Product does not match description/images',
  'Changed mind / No longer needed'
];

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // Return modal
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnReason, setReturnReason] = useState(RETURN_REASONS[0]);
  const [returnComment, setReturnComment] = useState('');
  const [isSubmittingReturn, setIsSubmittingReturn] = useState(false);

  // Cancel order modal
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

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

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleCancelOrder = async () => {
    setIsCancelling(true);
    try {
      const res = await fetch(`/api/orders/${id}/cancel`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        }
      });
      const data = await res.json();
      if (data.success) {
        setOrder(data.order);
        setShowCancelModal(false);
        addToast('Order cancelled successfully', 'info');
      } else {
        addToast(data.message, 'error');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleReturnSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingReturn(true);
    try {
      const res = await fetch(`/api/orders/${id}/return`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({
          reason: returnReason,
          comment: returnComment
        })
      });
      const data = await res.json();
      if (data.success) {
        setOrder(data.order);
        setShowReturnModal(false);
        addToast('Return request submitted successfully!', 'success');
      } else {
        addToast(data.message, 'error');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setIsSubmittingReturn(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold">Order Not Found</h2>
        <Link to="/orders" className="text-blue-600 hover:underline text-xs mt-2 block">Back to Orders</Link>
      </div>
    );
  }

  const canCancel = ['Order Placed', 'Payment Confirmed', 'Processing'].includes(order.orderStatus);
  const canReturn = order.orderStatus === 'Delivered';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Top back link */}
      <Link to="/orders" className="inline-flex items-center space-x-1 text-xs font-bold text-blue-600 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to All Orders</span>
      </Link>

      {/* Main Order Card */}
      <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-black text-slate-900 font-mono">{order.orderNumber}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                {order.orderStatus}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Ordered on {new Date(order.createdAt).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to={`/orders/${id}/track`}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow transition flex items-center space-x-1.5"
            >
              <Truck className="w-4 h-4" />
              <span>Track Order Live</span>
            </Link>

            <Link
              to={`/order-success/${id}`}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition flex items-center space-x-1.5"
            >
              <FileText className="w-4 h-4" />
              <span>Invoice</span>
            </Link>
          </div>
        </div>

        {/* Shipping & Payment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs border-b pb-6">
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Shipping Address</span>
            </h3>
            <p className="font-bold text-slate-900 text-sm">{order.shippingAddress?.fullName}</p>
            <p className="text-slate-600 leading-relaxed">
              {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - <b className="text-slate-900">{order.shippingAddress?.pincode}</b>
            </p>
            <p className="text-slate-600 font-medium">Contact: {order.shippingAddress?.phone}</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <CreditCard className="w-3.5 h-3.5 text-blue-600" />
              <span>Payment Details</span>
            </h3>
            <p className="font-bold text-slate-900 text-sm">{order.paymentMethod} Payment</p>
            <p className="text-slate-600">
              Status: <span className="font-bold text-emerald-700">{order.paymentStatus}</span>
            </p>
            {order.paymentDetails?.transactionId && (
              <p className="text-slate-500 font-mono text-[11px]">
                Txn ID: {order.paymentDetails.transactionId}
              </p>
            )}
            <p className="text-slate-600">
              Delivery Speed: <b className="text-slate-900">{order.deliveryMethod}</b>
            </p>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Items in this Order ({order.items?.length})
          </h3>
          <div className="divide-y divide-slate-100">
            {order.items?.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-4">
                  <Link to={`/products/${item.productId}`}>
                    <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg border bg-slate-50" />
                  </Link>
                  <div>
                    <Link to={`/products/${item.productId}`} className="font-bold text-slate-900 hover:text-blue-600 line-clamp-1 max-w-md">
                      {item.title}
                    </Link>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      Quantity: {item.quantity} {item.size ? `| Size: ${item.size}` : ''} {item.color ? `| Color: ${item.color}` : ''}
                    </p>
                    <span className="font-black text-slate-900 text-sm mt-1 block">₹{item.price?.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block">Subtotal</span>
                  <span className="font-black text-slate-900 text-sm">₹{item.subtotal?.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="border-t pt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
          <div className="flex items-center space-x-3">
            {canCancel && (
              <button
                onClick={() => setShowCancelModal(true)}
                className="px-4 py-2 rounded-lg border border-rose-300 text-rose-600 hover:bg-rose-50 font-bold transition flex items-center space-x-1.5"
              >
                <XCircle className="w-4 h-4" />
                <span>Cancel Order</span>
              </button>
            )}

            {canReturn && (
              <button
                onClick={() => setShowReturnModal(true)}
                className="px-4 py-2 rounded-lg border border-amber-400 text-amber-800 hover:bg-amber-50 font-bold transition flex items-center space-x-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Request Return / Replacement</span>
              </button>
            )}

            <Link
              to="/support"
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold transition flex items-center space-x-1.5"
            >
              <HelpCircle className="w-4 h-4 text-slate-500" />
              <span>Need Help?</span>
            </Link>
          </div>

          <div className="w-full md:w-64 space-y-1 text-right">
            <div className="flex justify-between text-slate-600">
              <span>Item Subtotal</span>
              <span className="font-bold text-slate-900">₹{order.pricing?.subtotal?.toLocaleString('en-IN')}</span>
            </div>
            {order.pricing?.couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Coupon Discount</span>
                <span>- ₹{order.pricing.couponDiscount}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee</span>
              <span className="font-bold">{order.pricing?.deliveryFee === 0 ? 'FREE' : `₹${order.pricing.deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Taxes (GST)</span>
              <span className="font-bold">₹{order.pricing?.tax}</span>
            </div>
            <div className="border-t pt-2 flex justify-between text-sm font-black text-slate-900">
              <span>Total Paid</span>
              <span className="text-base text-blue-600">₹{order.pricing?.total?.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CANCEL ORDER MODAL */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
              <XCircle className="w-6 h-6" />
            </div>
            <h3 className="text-center text-lg font-bold text-slate-900">Cancel Order #{order.orderNumber}?</h3>
            <p className="text-center text-xs text-slate-600 leading-relaxed">
              Are you sure you want to cancel this order? {order.paymentStatus === 'Paid' ? 'Your payment of ₹' + order.pricing?.total + ' will be refunded to your original payment method in 2-3 business days.' : ''}
            </p>
            <div className="flex items-center justify-center space-x-3 pt-2">
              <button
                onClick={() => setShowCancelModal(false)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
              >
                No, Keep Order
              </button>
              <button
                onClick={handleCancelOrder}
                disabled={isCancelling}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow"
              >
                {isCancelling ? 'Cancelling...' : 'Yes, Cancel Order'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RETURN REQUEST MODAL */}
      {showReturnModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleReturnSubmit} className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <div className="flex items-center space-x-2 border-b pb-3">
              <RotateCcw className="w-5 h-5 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900">Request Return / Replacement</h3>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Reason for Return *</label>
              <select
                value={returnReason}
                onChange={e => setReturnReason(e.target.value)}
                className="w-full p-2.5 border rounded-lg bg-slate-50 font-medium"
              >
                {RETURN_REASONS.map((r, i) => (
                  <option key={i} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Additional Comments / Specific Issue</label>
              <textarea
                value={returnComment}
                onChange={e => setReturnComment(e.target.value)}
                rows={3}
                placeholder="Explain the reason for replacement or refund..."
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div className="p-3 bg-blue-50 rounded-lg text-blue-900 space-y-0.5">
              <p className="font-bold">Doorstep Pickup Guarantee</p>
              <p className="text-[11px] text-blue-800">Our courier agent will inspect and collect the item from your delivery address.</p>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowReturnModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmittingReturn}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow"
              >
                {isSubmittingReturn ? 'Submitting...' : 'Submit Return'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default OrderDetailPage;
