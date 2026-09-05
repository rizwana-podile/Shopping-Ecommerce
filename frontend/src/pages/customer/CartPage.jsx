import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Trash2, 
  Heart, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Tag, 
  ShieldCheck, 
  ArrowRight, 
  Truck, 
  Percent,
  X
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';

const AVAILABLE_COUPONS = [
  { code: 'WELCOME10', desc: 'Flat 10% OFF on first order (Min ₹499)' },
  { code: 'FASHION15', desc: '15% OFF on Fashion & Jewellery (Min ₹999)' },
  { code: 'SAVE20', desc: '20% OFF on orders over ₹1,999' },
  { code: 'FREESHIP', desc: 'Free express shipping voucher' }
];

const CartPage = () => {
  const { cart, loading, updateQuantity, removeFromCart, applyCoupon, removeCoupon } = useCart();
  const { toggleWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const handleApplyCoupon = async (codeToApply) => {
    const code = codeToApply || couponInput;
    if (!code.trim()) return;
    setIsApplyingCoupon(true);
    await applyCoupon(code);
    setIsApplyingCoupon(false);
    setCouponInput('');
  };

  const handleMoveToWishlist = (item) => {
    toggleWishlist({
      _id: item.productId,
      title: item.title,
      price: item.price,
      mrp: item.mrp,
      discount: item.discount,
      images: [item.image]
    });
    removeFromCart(item.productId, item.size, item.color);
  };

  const freeDeliveryThreshold = 999;
  const amountNeededForFreeShip = Math.max(0, freeDeliveryThreshold - cart.subtotal);
  const freeShipPercent = Math.min(100, Math.round((cart.subtotal / freeDeliveryThreshold) * 100));

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-card border border-slate-200">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Missing Cart items?</h2>
          <p className="text-xs text-slate-500 mb-6">Log in to see the items you previously added to your cart</p>
          <Link
            to="/login"
            className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Login to Your Account
          </Link>
        </div>
      </div>
    );
  }

  if (cart.items.length === 0 && !loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-card border border-slate-200">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-1">Your Cart is empty!</h2>
          <p className="text-xs text-slate-500 mb-6">Explore our curated collections and add your favorite items</p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow transition"
          >
            <span>Shop Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-6">
        Shopping Cart ({cart.items.length} {cart.items.length === 1 ? 'item' : 'items'})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Cart Items List & Free Delivery Bar */}
        <div className="lg:col-span-8 space-y-4">
          {/* Free Shipping Progress Indicator */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="flex items-center space-x-1.5 text-slate-700">
                <Truck className="w-4 h-4 text-blue-600" />
                <span>
                  {amountNeededForFreeShip > 0
                    ? `Add ₹${amountNeededForFreeShip} more to qualify for FREE Delivery!`
                    : '🎉 You have unlocked FREE Delivery!'}
                </span>
              </span>
              <span className="text-blue-600">{freeShipPercent}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-500 rounded-full"
                style={{ width: `${freeShipPercent}%` }}
              />
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-xl shadow-card border border-slate-200 divide-y divide-slate-100">
            {cart.items.map((item, idx) => (
              <div key={idx} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <Link to={`/products/${item.productId}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-lg bg-slate-50 border border-slate-200 flex-shrink-0"
                    />
                  </Link>

                  <div className="min-w-0">
                    <Link
                      to={`/products/${item.productId}`}
                      className="text-sm font-bold text-slate-900 hover:text-blue-600 transition line-clamp-1"
                    >
                      {item.title}
                    </Link>
                    <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1">
                      {item.size && <span>Size: <b className="text-slate-800">{item.size}</b></span>}
                      {item.color && <span>Color: <b className="text-slate-800">{item.color}</b></span>}
                    </div>

                    <div className="flex items-baseline space-x-2 mt-1.5">
                      <span className="text-base font-black text-slate-900">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      {item.mrp && item.mrp > item.price && (
                        <>
                          <span className="text-xs text-slate-400 line-through">
                            ₹{(item.mrp * item.quantity).toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] font-bold text-emerald-600">
                            {item.discount}% off
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity Controls & Action Buttons */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3">
                  <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50">
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                      className="p-1.5 hover:bg-slate-200 text-slate-700 transition"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-black text-slate-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                      disabled={item.stock && item.quantity >= item.stock}
                      className="p-1.5 hover:bg-slate-200 text-slate-700 transition disabled:opacity-30"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-3 text-xs font-semibold">
                    <button
                      onClick={() => handleMoveToWishlist(item)}
                      className="text-slate-600 hover:text-blue-600 transition flex items-center space-x-1"
                    >
                      <Heart className="w-3.5 h-3.5" />
                      <span>Save for later</span>
                    </button>
                    <button
                      onClick={() => removeFromCart(item.productId, item.size, item.color)}
                      className="text-slate-400 hover:text-rose-600 transition"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Coupons & Price Summary */}
        <div className="lg:col-span-4 space-y-4">
          {/* Coupon Box */}
          <div className="bg-white p-4 rounded-xl shadow-card border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <Tag className="w-4 h-4 text-blue-600" />
              <span>Apply Coupons & Promo Code</span>
            </div>

            {cart.couponCode ? (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-emerald-800">{cart.couponCode} applied</span>
                  <p className="text-[11px] text-emerald-600 font-medium">You saved ₹{cart.couponDiscount}!</p>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-rose-600 hover:underline font-bold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 p-2 border border-slate-300 rounded-lg text-xs font-mono font-bold uppercase focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                  <button
                    onClick={() => handleApplyCoupon()}
                    disabled={isApplyingCoupon || !couponInput.trim()}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition disabled:opacity-50"
                  >
                    {isApplyingCoupon ? '...' : 'Apply'}
                  </button>
                </div>

                {/* Clickable Quick Coupon suggestions */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Available Offers</span>
                  {AVAILABLE_COUPONS.map((c) => (
                    <div
                      key={c.code}
                      onClick={() => handleApplyCoupon(c.code)}
                      className="p-2 rounded border border-dashed border-blue-200 bg-blue-50/40 hover:bg-blue-50 cursor-pointer flex items-center justify-between text-xs transition"
                    >
                      <div>
                        <span className="font-mono font-black text-blue-700">{c.code}</span>
                        <p className="text-[10px] text-slate-500">{c.desc}</p>
                      </div>
                      <span className="text-[11px] font-bold text-blue-600">APPLY</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Price Details Card */}
          <div className="bg-white p-5 rounded-xl shadow-card border border-slate-200 space-y-4">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 border-b pb-2">
              Price Details
            </h2>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 font-medium">
                <span>Price ({cart.items.length} items)</span>
                <span className="font-bold text-slate-800">₹{cart.totalMrp?.toLocaleString('en-IN')}</span>
              </div>

              {cart.mrpDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount on MRP</span>
                  <span>- ₹{cart.mrpDiscount?.toLocaleString('en-IN')}</span>
                </div>
              )}

              {cart.couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Coupon Discount</span>
                  <span>- ₹{cart.couponDiscount?.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 font-medium">
                <span>Estimated GST & Taxes (5%)</span>
                <span className="font-bold text-slate-800">₹{cart.tax?.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-slate-600 font-medium">
                <span>Delivery Charges</span>
                <span className={cart.deliveryFee === 0 ? 'text-emerald-600 font-bold' : 'font-bold text-slate-800'}>
                  {cart.deliveryFee === 0 ? 'FREE' : `₹${cart.deliveryFee}`}
                </span>
              </div>
            </div>

            <div className="border-t border-dashed border-slate-300 pt-3 flex items-baseline justify-between">
              <span className="text-sm font-black text-slate-900 uppercase">Total Amount</span>
              <span className="text-xl font-black text-slate-900">
                ₹{cart.total?.toLocaleString('en-IN')}
              </span>
            </div>

            {cart.mrpDiscount + cart.couponDiscount > 0 && (
              <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 p-2 rounded text-center">
                You will save ₹{(cart.mrpDiscount + cart.couponDiscount).toLocaleString('en-IN')} on this order!
              </p>
            )}

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3 bg-[#fb641b] hover:bg-[#e85811] text-white font-extrabold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98] flex items-center justify-center space-x-2"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Safe and Secure Payments. Easy returns.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
