import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  MapPin, 
  CreditCard, 
  Truck, 
  QrCode, 
  ShieldCheck, 
  Plus, 
  Edit3, 
  ArrowRight,
  AlertCircle,
  Clock,
  Building,
  Wallet
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const CheckoutPage = () => {
  const { user, addAddress, isAuthenticated } = useAuth();
  const { cart, clearCart } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Multi-step: 1 = Address, 2 = Delivery Method, 3 = Payment, 4 = Review & Place
  const [step, setStep] = useState(1);

  // Address State
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    type: 'Home'
  });

  // Delivery Speed
  const [deliveryMethod, setDeliveryMethod] = useState('Standard'); // 'Standard' or 'Express'

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI', 'COD', 'Card', 'NetBanking', 'Wallet'
  
  // Payment Details
  const [upiId, setUpiId] = useState('aarav@okhdfcbank');
  const [upiQrUrl, setUpiQrUrl] = useState('');
  const [cardDetails, setCardDetails] = useState({
    number: '4532 8901 2345 6789',
    name: 'AARAV SHARMA',
    expiry: '08/29',
    cvv: '890'
  });
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [codCaptcha, setCodCaptcha] = useState('');
  const [captchaCode] = useState(() => Math.floor(1000 + Math.random() * 9000).toString());

  const [isProcessing, setIsProcessing] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);

  // If user has saved addresses, set default
  useEffect(() => {
    if (user && user.addresses && user.addresses.length > 0) {
      const defaultIdx = user.addresses.findIndex(a => a.isDefault);
      setSelectedAddressIndex(defaultIdx >= 0 ? defaultIdx : 0);
    } else {
      setShowAddressForm(true);
    }
  }, [user]);

  // Load UPI QR image
  useEffect(() => {
    const totalWithSpeed = cart.total + (deliveryMethod === 'Express' ? 99 : 0);
    const upiStr = `upi://pay?pa=shopsphere.pay@icici&pn=ShopSphere&am=${totalWithSpeed}&cu=INR`;
    setUpiQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiStr)}`);
  }, [cart.total, deliveryMethod]);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    if (!newAddress.fullName || !newAddress.phone || !newAddress.street || !newAddress.pincode) {
      addToast('Please fill all mandatory address fields', 'warning');
      return;
    }
    const res = await addAddress(newAddress);
    if (res.success) {
      setShowAddressForm(false);
      setSelectedAddressIndex((user.addresses?.length || 1) - 1);
      addToast('Delivery address saved!', 'success');
    }
  };

  const handlePlaceOrder = async () => {
    const selectedAddress = user.addresses?.[selectedAddressIndex];
    if (!selectedAddress) {
      addToast('Please select or add a delivery address', 'warning');
      setStep(1);
      return;
    }

    if (paymentMethod === 'COD') {
      if (codCaptcha !== captchaCode) {
        addToast(`Invalid Captcha. Please enter the 4-digit code: ${captchaCode}`, 'error');
        return;
      }
    }

    setIsProcessing(true);

    try {
      // 1. Process payment verification if non-COD
      let paymentTxnId = '';
      if (paymentMethod !== 'COD') {
        const payRes = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            method: paymentMethod,
            amount: cart.total + (deliveryMethod === 'Express' ? 99 : 0),
            upiId: paymentMethod === 'UPI' ? upiId : '',
            cardNumber: paymentMethod === 'Card' ? cardDetails.number : '',
            bankName: paymentMethod === 'NetBanking' ? selectedBank : '',
            simulateFailure
          })
        });
        const payData = await payRes.json();
        if (!payRes.ok || !payData.success) {
          throw new Error(payData.message || 'Payment failed. Please retry.');
        }
        paymentTxnId = payData.transactionId;
      }

      // 2. Submit order to backend
      const expressFee = deliveryMethod === 'Express' ? 99 : 0;
      const finalPricing = {
        ...cart,
        deliveryFee: cart.deliveryFee + expressFee,
        total: cart.total + expressFee
      };

      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({
          items: cart.items.map(item => ({
            productId: item.productId,
            title: item.title,
            image: item.image,
            price: item.price,
            originalPrice: item.mrp || item.price,
            quantity: item.quantity,
            size: item.size,
            color: item.color,
            sellerId: item.sellerId,
            subtotal: item.price * item.quantity
          })),
          shippingAddress: selectedAddress,
          deliveryMethod,
          pricing: finalPricing,
          paymentMethod,
          paymentDetails: {
            transactionId: paymentTxnId || 'COD_VERIFIED_' + Date.now(),
            upiId: paymentMethod === 'UPI' ? upiId : '',
            paidAt: paymentMethod !== 'COD' ? new Date() : null
          }
        })
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.success) {
        throw new Error(orderData.message || 'Failed to create order');
      }

      // Clear local cart and redirect
      await clearCart();
      addToast('Order Placed Successfully! 🎉', 'success');
      navigate(`/order-success/${orderData.order._id || orderData.order.id}`);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const finalTotal = cart.total + (deliveryMethod === 'Express' ? 99 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Checkout Progress Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-2 sm:space-x-6 text-xs font-bold">
          <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>1</span>
            <span>Delivery Address</span>
          </div>
          <span className="h-0.5 w-6 sm:w-12 bg-slate-200" />
          <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>2</span>
            <span>Delivery Speed</span>
          </div>
          <span className="h-0.5 w-6 sm:w-12 bg-slate-200" />
          <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-blue-600' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
              step >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>3</span>
            <span>Payment Method</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: Multi-step accordions */}
        <div className="lg:col-span-8 space-y-6">
          {/* STEP 1: DELIVERY ADDRESS */}
          <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h2 className="text-base font-black text-slate-900 uppercase tracking-wider">
                  1. Delivery Address
                </h2>
              </div>
              {step > 1 && (
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  Change
                </button>
              )}
            </div>

            {step === 1 ? (
              <div className="space-y-4">
                {/* Saved addresses radio cards */}
                {user.addresses && user.addresses.length > 0 && !showAddressForm && (
                  <div className="space-y-3">
                    {user.addresses.map((addr, idx) => (
                      <label
                        key={idx}
                        className={`flex items-start space-x-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                          selectedAddressIndex === idx
                            ? 'border-blue-600 bg-blue-50/30 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="address"
                          checked={selectedAddressIndex === idx}
                          onChange={() => setSelectedAddressIndex(idx)}
                          className="mt-1 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1 text-xs">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-bold text-slate-900 text-sm">{addr.fullName}</span>
                            <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600 uppercase">
                              {addr.type || 'Home'}
                            </span>
                            <span className="text-slate-600 font-semibold">{addr.phone}</span>
                          </div>
                          <p className="text-slate-600 leading-relaxed">
                            {addr.street}, {addr.city}, {addr.state} - <b className="text-slate-900">{addr.pincode}</b>
                          </p>
                        </div>
                      </label>
                    ))}

                    <div className="flex items-center space-x-4 pt-2">
                      <button
                        onClick={() => setShowAddressForm(true)}
                        className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add New Address</span>
                      </button>
                      <button
                        onClick={() => setStep(2)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow transition"
                      >
                        Deliver to this Address
                      </button>
                    </div>
                  </div>
                )}

                {/* Add New Address Form */}
                {showAddressForm && (
                  <form onSubmit={handleSaveAddress} className="space-y-3 p-4 bg-slate-50 rounded-xl border">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Add New Address</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={newAddress.fullName}
                          onChange={e => setNewAddress({ ...newAddress, fullName: e.target.value })}
                          className="w-full p-2 border rounded text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">Mobile Number *</label>
                        <input
                          type="tel"
                          required
                          value={newAddress.phone}
                          onChange={e => setNewAddress({ ...newAddress, phone: e.target.value })}
                          className="w-full p-2 border rounded text-xs bg-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-bold text-slate-600">Flat, House no., Building, Street *</label>
                        <input
                          type="text"
                          required
                          value={newAddress.street}
                          onChange={e => setNewAddress({ ...newAddress, street: e.target.value })}
                          className="w-full p-2 border rounded text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">City *</label>
                        <input
                          type="text"
                          required
                          value={newAddress.city}
                          onChange={e => setNewAddress({ ...newAddress, city: e.target.value })}
                          className="w-full p-2 border rounded text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">State *</label>
                        <input
                          type="text"
                          required
                          value={newAddress.state}
                          onChange={e => setNewAddress({ ...newAddress, state: e.target.value })}
                          className="w-full p-2 border rounded text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">Pincode *</label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={newAddress.pincode}
                          onChange={e => setNewAddress({ ...newAddress, pincode: e.target.value })}
                          className="w-full p-2 border rounded text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">Address Type</label>
                        <select
                          value={newAddress.type}
                          onChange={e => setNewAddress({ ...newAddress, type: e.target.value })}
                          className="w-full p-2 border rounded text-xs bg-white"
                        >
                          <option value="Home">Home (All day delivery)</option>
                          <option value="Work">Work (Delivery between 10 AM - 6 PM)</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 pt-2">
                      <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow"
                      >
                        Save & Continue
                      </button>
                      {user.addresses?.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowAddressForm(false)}
                          className="text-xs text-slate-600 hover:underline"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="text-xs text-slate-700">
                <span className="font-bold text-slate-900">{user.addresses?.[selectedAddressIndex]?.fullName}</span> - {user.addresses?.[selectedAddressIndex]?.street}, {user.addresses?.[selectedAddressIndex]?.city} ({user.addresses?.[selectedAddressIndex]?.pincode})
              </div>
            )}
          </div>

          {/* STEP 2: DELIVERY METHOD / SPEED */}
          <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-blue-600" />
                <h2 className="text-base font-black text-slate-900 uppercase tracking-wider">
                  2. Delivery Options
                </h2>
              </div>
              {step > 2 && (
                <button
                  onClick={() => setStep(2)}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  Change
                </button>
              )}
            </div>

            {step === 2 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label
                    className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-start space-x-3 ${
                      deliveryMethod === 'Standard' ? 'border-blue-600 bg-blue-50/40 shadow-sm' : 'border-slate-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'Standard'}
                      onChange={() => setDeliveryMethod('Standard')}
                      className="mt-0.5 text-blue-600"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 text-sm">Standard Delivery</span>
                        <span className="text-emerald-700 font-bold text-xs bg-emerald-100 px-1.5 py-0.2 rounded">FREE</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Estimated Delivery: 3 to 4 business days</p>
                    </div>
                  </label>

                  <label
                    className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-start space-x-3 ${
                      deliveryMethod === 'Express' ? 'border-blue-600 bg-blue-50/40 shadow-sm' : 'border-slate-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'Express'}
                      onChange={() => setDeliveryMethod('Express')}
                      className="mt-0.5 text-blue-600"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 text-sm">Express Priority</span>
                        <span className="text-blue-700 font-bold text-xs bg-blue-100 px-1.5 py-0.2 rounded">+ ₹99</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Guaranteed Delivery: Next Day by 7:00 PM</p>
                    </div>
                  </label>
                </div>

                <button
                  onClick={() => setStep(3)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow transition"
                >
                  Continue to Payment
                </button>
              </div>
            ) : (
              <div className="text-xs text-slate-700">
                Method: <b className="text-slate-900">{deliveryMethod} Delivery</b> ({deliveryMethod === 'Express' ? '+₹99 Express' : 'Free Standard'})
              </div>
            )}
          </div>

          {/* STEP 3: PAYMENT METHOD */}
          <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <h2 className="text-base font-black text-slate-900 uppercase tracking-wider">
                  3. Payment Options
                </h2>
              </div>
            </div>

            {step >= 3 && (
              <div className="space-y-6">
                {/* Payment tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { id: 'UPI', label: 'UPI (QR / VPA)', icon: QrCode },
                    { id: 'COD', label: 'Cash on Delivery', icon: Truck },
                    { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard },
                    { id: 'NetBanking', label: 'Net Banking', icon: Building },
                    { id: 'Wallet', label: 'Sphere Wallet', icon: Wallet }
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPaymentMethod(tab.id)}
                        className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center space-y-1.5 transition ${
                          paymentMethod === tab.id
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-center">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: UPI */}
                {paymentMethod === 'UPI' && (
                  <div className="p-5 bg-blue-50/40 rounded-xl border border-blue-200 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="flex flex-col items-center text-center p-3 bg-white rounded-xl shadow-sm border border-slate-200">
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Scan with Google Pay, PhonePe, Paytm or BHIM
                      </span>
                      {upiQrUrl && (
                        <img src={upiQrUrl} alt="UPI QR Code" className="w-44 h-44 rounded border p-1" />
                      )}
                      <p className="text-[11px] text-slate-500 mt-2 font-medium">
                        Amount to Pay: <b className="text-slate-900 text-sm">₹{finalTotal.toLocaleString('en-IN')}</b>
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-slate-800 block mb-1">
                          Or Enter UPI ID / VPA
                        </label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={e => setUpiId(e.target.value)}
                          placeholder="e.g. mobile@upi or username@okhdfcbank"
                          className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-600 bg-white"
                        />
                      </div>

                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 space-y-1">
                        <span className="font-bold flex items-center space-x-1">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>Safe Mock Payment Gateway</span>
                        </span>
                        <p className="text-[11px] text-amber-800">
                          This is a sandbox mock payment workflow. No real funds are deducted.
                        </p>
                      </div>

                      {/* Simulation toggle */}
                      <label className="flex items-center space-x-2 text-xs font-semibold text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={simulateFailure}
                          onChange={e => setSimulateFailure(e.target.checked)}
                          className="rounded text-rose-600"
                        />
                        <span>Simulate Payment Failure (to test retry workflow)</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* TAB 2: CASH ON DELIVERY */}
                {paymentMethod === 'COD' && (
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                    <div className="flex items-center space-x-2 text-emerald-700 font-bold text-xs">
                      <Truck className="w-4 h-4" />
                      <span>Cash on Delivery is Available for your delivery location</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      You can pay via Cash or UPI QR Code directly to the delivery agent upon receiving your shipment.
                    </p>

                    {/* Verification Captcha */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-2 max-w-sm">
                      <label className="text-xs font-bold text-slate-800 block">
                        Enter Verification Code to Confirm Order:
                      </label>
                      <div className="flex items-center space-x-3">
                        <span className="px-3 py-1.5 bg-slate-800 text-amber-300 font-mono font-black text-base tracking-widest rounded select-none">
                          {captchaCode}
                        </span>
                        <input
                          type="text"
                          maxLength={4}
                          value={codCaptcha}
                          onChange={e => setCodCaptcha(e.target.value)}
                          placeholder="Enter 4 digits"
                          className="p-2 border rounded text-xs font-mono font-bold w-32 focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: CARDS */}
                {paymentMethod === 'Card' && (
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Credit / Debit / ATM Card
                    </h3>
                    <div className="space-y-3 max-w-md">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600">Card Number</label>
                        <input
                          type="text"
                          value={cardDetails.number}
                          onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })}
                          className="w-full p-2 border rounded text-xs font-mono font-bold bg-white"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-bold text-slate-600">Valid Thru (MM/YY)</label>
                          <input
                            type="text"
                            value={cardDetails.expiry}
                            onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                            className="w-full p-2 border rounded text-xs font-mono bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-slate-600">CVV</label>
                          <input
                            type="password"
                            maxLength={3}
                            value={cardDetails.cvv}
                            onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                            className="w-full p-2 border rounded text-xs font-mono bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: NET BANKING */}
                {paymentMethod === 'NetBanking' && (
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Select Bank</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Bank', 'Punjab National Bank'].map(bank => (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`p-2.5 rounded-lg border text-xs font-semibold text-center transition ${
                            selectedBank === bank ? 'border-blue-600 bg-blue-50 text-blue-800 font-bold' : 'bg-white border-slate-200'
                          }`}
                        >
                          {bank}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: WALLET */}
                {paymentMethod === 'Wallet' && (
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
                      <div className="flex items-center space-x-2">
                        <Wallet className="w-5 h-5 text-emerald-600" />
                        <div>
                          <span className="font-bold text-xs text-slate-900">ShopSphere Cash Balance</span>
                          <p className="text-[10px] text-slate-500">Available: ₹25,000</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                        Active
                      </span>
                    </div>
                  </div>
                )}

                {/* Final Confirmation Button */}
                <div className="pt-4 border-t">
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="w-full py-4 bg-[#fb641b] hover:bg-[#e85811] text-white font-black text-sm rounded-xl shadow-xl hover:shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <span>Processing Secure Order...</span>
                    ) : (
                      <>
                        <span>PLACE ORDER & PAY ₹{finalTotal.toLocaleString('en-IN')}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Order Summary Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl shadow-card border border-slate-200 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 border-b pb-2">
              Order Summary ({cart.items.length} items)
            </h3>

            {/* Quick item thumbnails */}
            <div className="max-h-52 overflow-y-auto divide-y divide-slate-100 pr-1 space-y-2">
              {cart.items.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 pt-2">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded bg-slate-50 border" />
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-bold text-slate-800 truncate">{item.title}</p>
                    <p className="text-slate-500">Qty: {item.quantity} {item.size ? `| Size: ${item.size}` : ''}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Details */}
            <div className="space-y-2 text-xs border-t pt-3">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">₹{cart.subtotal?.toLocaleString('en-IN')}</span>
              </div>
              {cart.couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon Discount ({cart.couponCode})</span>
                  <span>- ₹{cart.couponDiscount?.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charges</span>
                <span className={cart.deliveryFee === 0 && deliveryMethod === 'Standard' ? 'text-emerald-600 font-bold' : 'font-bold'}>
                  {deliveryMethod === 'Express' ? '₹99 (Express)' : (cart.deliveryFee === 0 ? 'FREE' : `₹${cart.deliveryFee}`)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST / Taxes</span>
                <span className="font-bold text-slate-900">₹{cart.tax?.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="border-t border-dashed border-slate-300 pt-3 flex items-baseline justify-between">
              <span className="text-sm font-black text-slate-900 uppercase">Grand Total</span>
              <span className="text-2xl font-black text-slate-900">
                ₹{finalTotal?.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500 space-y-1">
              <div className="flex items-center space-x-1 text-emerald-700 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>ShopSphere Buyer Protection</span>
              </div>
              <p>Safe bank payment gateways, easy returns within 7 days, and doorstep replacements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
