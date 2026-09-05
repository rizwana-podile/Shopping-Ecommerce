import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  Download, 
  Printer, 
  ArrowRight, 
  Clock, 
  ShieldCheck,
  FileText
} from 'lucide-react';

const OrderSuccessPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  useEffect(() => {
    // Fire confetti on load
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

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
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800">Order confirmed!</h2>
        <p className="text-xs text-slate-500 mb-4">View your order details in Order History.</p>
        <Link to="/orders" className="text-xs font-bold text-blue-600 hover:underline">View My Orders</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      {/* Celebration Header Card */}
      <div className="bg-white rounded-2xl p-8 shadow-card border border-slate-200 text-center space-y-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          Thank you for your order! 🎉
        </h1>
        <p className="text-xs text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
          Your order has been placed and confirmed. A confirmation notification and receipt have been generated.
        </p>

        <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-xs">
          <span className="text-slate-500 font-semibold">Order ID:</span>
          <span className="font-mono font-black text-blue-600">{order.orderNumber}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            to={`/orders/${order._id || order.id}/track`}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition flex items-center space-x-2"
          >
            <Truck className="w-4 h-4" />
            <span>Track Delivery Live</span>
          </Link>

          <button
            onClick={() => setShowInvoiceModal(true)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-5 py-3 rounded-xl transition flex items-center space-x-2"
          >
            <FileText className="w-4 h-4 text-slate-600" />
            <span>View & Download Invoice</span>
          </button>
        </div>
      </div>

      {/* Order Details Preview Card */}
      <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200 space-y-4 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b pb-4">
          <div>
            <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Delivery Address</span>
            <p className="font-bold text-slate-900">{order.shippingAddress?.fullName}</p>
            <p className="text-slate-600">{order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</p>
            <p className="text-slate-600">Phone: {order.shippingAddress?.phone}</p>
          </div>
          <div>
            <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Payment Information</span>
            <p className="font-bold text-slate-900">{order.paymentMethod} Payment</p>
            <p className="text-slate-600">Status: <span className="text-emerald-700 font-bold">{order.paymentStatus}</span></p>
            <p className="text-slate-600">Total Amount: <b className="text-slate-900">₹{order.pricing?.total?.toLocaleString('en-IN')}</b></p>
          </div>
        </div>

        {/* Ordered Items List */}
        <div>
          <span className="font-bold text-slate-400 uppercase tracking-wider block mb-2">Items in this shipment</span>
          <div className="divide-y divide-slate-100">
            {order.items?.map((item, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded border" />
                  <div>
                    <p className="font-bold text-slate-900 truncate max-w-sm">{item.title}</p>
                    <p className="text-[11px] text-slate-500">Qty: {item.quantity} {item.size ? `| Size: ${item.size}` : ''}</p>
                  </div>
                </div>
                <span className="font-bold text-slate-900">₹{item.subtotal?.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-3 flex items-center justify-between">
          <Link to="/products" className="text-blue-600 hover:underline font-bold flex items-center space-x-1">
            <span>Continue Shopping</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link to="/orders" className="text-slate-600 hover:underline font-medium">
            Go to My Orders
          </Link>
        </div>
      </div>

      {/* PRINTABLE / DOWNLOADABLE TAX INVOICE MODAL */}
      {showInvoiceModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-6 text-xs text-slate-800">
            {/* Invoice Header */}
            <div className="flex items-start justify-between border-b pb-4">
              <div>
                <h2 className="text-xl font-black text-blue-600">ShopSphere</h2>
                <p className="text-[11px] text-slate-500">ShopSphere Internet Pvt Ltd | GSTIN: 27AAACS1429B1Z8</p>
                <p className="text-[11px] text-slate-500">Tax Invoice / Bill of Supply</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">Invoice: INV-{order.orderNumber.replace('ORD-', '')}</p>
                <p className="text-[11px] text-slate-500">Date: {new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                <p className="text-[11px] text-slate-500">Order: {order.orderNumber}</p>
              </div>
            </div>

            {/* Bill To */}
            <div className="grid grid-cols-2 gap-4 border-b pb-4">
              <div>
                <span className="font-bold text-slate-500 uppercase text-[10px]">Billed To:</span>
                <p className="font-bold">{order.customerName}</p>
                <p>{order.shippingAddress?.street}, {order.shippingAddress?.city}</p>
                <p>{order.shippingAddress?.state} - {order.shippingAddress?.pincode}</p>
                <p>Phone: {order.shippingAddress?.phone}</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-slate-500 uppercase text-[10px]">Payment Summary:</span>
                <p>Mode: <b>{order.paymentMethod}</b></p>
                <p>Status: <b className="text-emerald-700">{order.paymentStatus}</b></p>
                <p>Transaction ID: <span className="font-mono text-[10px]">{order.paymentDetails?.transactionId || 'N/A'}</span></p>
              </div>
            </div>

            {/* Items Table */}
            <div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b bg-slate-50 text-[11px] font-bold text-slate-600">
                    <th className="p-2">Item Description</th>
                    <th className="p-2 text-center">Qty</th>
                    <th className="p-2 text-right">Price</th>
                    <th className="p-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {order.items?.map((it, idx) => (
                    <tr key={idx}>
                      <td className="p-2 font-medium">{it.title}</td>
                      <td className="p-2 text-center">{it.quantity}</td>
                      <td className="p-2 text-right">₹{it.price}</td>
                      <td className="p-2 text-right font-bold">₹{it.subtotal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pricing Summary */}
            <div className="border-t pt-3 space-y-1 text-right">
              <p>Subtotal: <b>₹{order.pricing?.subtotal?.toLocaleString('en-IN')}</b></p>
              {order.pricing?.couponDiscount > 0 && (
                <p className="text-emerald-600">Coupon Discount: <b>- ₹{order.pricing.couponDiscount}</b></p>
              )}
              <p>Delivery Charges: <b>₹{order.pricing?.deliveryFee || 0}</b></p>
              <p>Taxes (GST 5% included): <b>₹{order.pricing?.tax || 0}</b></p>
              <p className="text-base font-black text-slate-900 pt-1">
                Grand Total: ₹{order.pricing?.total?.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="border-t pt-4 flex items-center justify-between">
              <button
                onClick={handlePrint}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg flex items-center space-x-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF</span>
              </button>
              <button
                onClick={() => setShowInvoiceModal(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 font-bold rounded-lg text-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSuccessPage;
