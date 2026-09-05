import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  User, 
  MapPin, 
  Package, 
  Heart, 
  Bell, 
  RotateCcw, 
  HelpCircle, 
  LogOut, 
  Plus, 
  Trash2, 
  Check, 
  CreditCard,
  Tag,
  ShieldCheck,
  Edit2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const TABS = [
  { id: 'profile', label: 'Personal Info', icon: User },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'returns', label: 'Returns & Refunds', icon: RotateCcw },
  { id: 'coupons', label: 'My Coupons', icon: Tag },
  { id: 'support', label: 'Help & Support', icon: HelpCircle }
];

const AVAILABLE_COUPONS = [
  { code: 'WELCOME10', desc: 'Flat 10% OFF on first order', min: 499, disc: '10%' },
  { code: 'FASHION15', desc: '15% OFF on Fashion & Jewellery', min: 999, disc: '15%' },
  { code: 'SAVE20', desc: '20% OFF on festive orders', min: 1999, disc: '20%' },
  { code: 'FREESHIP', desc: 'Free express shipping voucher', min: 499, disc: 'Free Ship' }
];

const ProfilePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';

  const { user, updateProfile, addAddress, deleteAddress, setDefaultAddress, logout } = useAuth();
  const { addToast } = useToast();

  const [nameInput, setNameInput] = useState(user?.name || '');
  const [phoneInput, setPhoneInput] = useState(user?.phone || '');
  const [savingProfile, setSavingProfile] = useState(false);

  // Address form
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [addressForm, setAddressForm] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    type: 'Home'
  });

  useEffect(() => {
    if (user) {
      setNameInput(user.name || '');
      setPhoneInput(user.phone || '');
    }
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile({ name: nameInput, phone: phoneInput });
      addToast('Profile updated successfully!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.street || !addressForm.pincode) {
      addToast('Please fill all mandatory fields', 'warning');
      return;
    }
    const res = await addAddress(addressForm);
    if (res.success) {
      setShowAddressModal(false);
      setAddressForm({ fullName: '', phone: '', street: '', city: '', state: '', pincode: '', type: 'Home' });
      addToast('New address saved successfully!', 'success');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* LEFT SIDEBAR: PROFILE CARD & TABS */}
        <div className="md:col-span-4 lg:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex items-center space-x-3">
            <img
              src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
              alt={user?.name}
              className="w-12 h-12 rounded-full border bg-slate-50 object-cover"
            />
            <div className="min-w-0">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Hello,</span>
              <h2 className="text-sm font-black text-slate-900 truncate">{user?.name}</h2>
              <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider bg-blue-50 px-1.5 py-0.2 rounded">
                {user?.role} Account
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden text-xs divide-y divide-slate-100">
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSearchParams({ tab: tab.id })}
                  className={`w-full flex items-center space-x-3 px-4 py-3 font-semibold text-left transition ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}

            <button
              onClick={logout}
              className="w-full flex items-center space-x-3 px-4 py-3 font-semibold text-rose-600 hover:bg-rose-50 text-left transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* RIGHT CONTENT PANE */}
        <div className="md:col-span-8 lg:col-span-9 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 min-h-[480px]">
          {/* TAB 1: PERSONAL INFO */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="border-b pb-3">
                <h2 className="text-lg font-bold text-slate-900">Personal Information</h2>
                <p className="text-xs text-slate-500">Manage your name, phone number and account credentials</p>
              </div>

              <form onSubmit={handleUpdateProfile} className="max-w-md space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    className="w-full p-2.5 border rounded-lg bg-slate-50 font-medium focus:bg-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Email Address</label>
                  <input
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full p-2.5 border rounded-lg bg-slate-100 text-slate-500 cursor-not-allowed font-medium"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Email address cannot be modified</span>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={e => setPhoneInput(e.target.value)}
                    className="w-full p-2.5 border rounded-lg bg-slate-50 font-medium focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow transition text-xs"
                >
                  {savingProfile ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Saved Addresses</h2>
                  <p className="text-xs text-slate-500">Manage your shipping destinations for faster checkout</p>
                </div>
                <button
                  onClick={() => setShowAddressModal(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow flex items-center space-x-1.5 transition"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Address</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user?.addresses?.map((addr, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2 text-xs relative">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 text-sm">{addr.fullName}</span>
                        <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-[10px] font-bold rounded">
                          {addr.type || 'Home'}
                        </span>
                      </div>
                      {addr.isDefault ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                          Default
                        </span>
                      ) : (
                        <button
                          onClick={() => setDefaultAddress(addr._id)}
                          className="text-[10px] font-bold text-blue-600 hover:underline"
                        >
                          Set Default
                        </button>
                      )}
                    </div>

                    <p className="text-slate-600 leading-relaxed">
                      {addr.street}, {addr.city}, {addr.state} - <b className="text-slate-900">{addr.pincode}</b>
                    </p>
                    <p className="text-slate-600">Mobile: <b>{addr.phone}</b></p>

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => deleteAddress(addr._id)}
                        className="text-slate-400 hover:text-rose-600 transition"
                        title="Delete Address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h2 className="text-lg font-bold text-slate-900">Orders & Deliveries</h2>
                <Link to="/orders" className="text-xs font-bold text-blue-600 hover:underline">
                  Go to Full Orders Dashboard
                </Link>
              </div>
              <p className="text-xs text-slate-600">
                You can track your packages in real-time, request returns, or download tax invoices directly from your Orders Hub.
              </p>
              <Link
                to="/orders"
                className="inline-block bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow"
              >
                View My Orders
              </Link>
            </div>
          )}

          {/* TAB 4: RETURNS & REFUNDS */}
          {activeTab === 'returns' && (
            <div className="space-y-4">
              <div className="border-b pb-3">
                <h2 className="text-lg font-bold text-slate-900">Returns & Refunds</h2>
                <p className="text-xs text-slate-500">Track return requests, QC status, and refund transactions</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                <h3 className="font-bold text-slate-900">7-Day Easy Returns Policy</h3>
                <p className="text-slate-600 leading-relaxed">
                  All eligible items can be returned or replaced within 7 days of delivery. Once approved, our courier partner conducts doorstep pickup and refund is processed in 24-48 hours.
                </p>
                <Link to="/orders?tab=Returned" className="text-blue-600 font-bold hover:underline inline-block mt-2">
                  View Return Requests
                </Link>
              </div>
            </div>
          )}

          {/* TAB 5: COUPONS */}
          {activeTab === 'coupons' && (
            <div className="space-y-4">
              <div className="border-b pb-3">
                <h2 className="text-lg font-bold text-slate-900">Available Promotional Coupons</h2>
                <p className="text-xs text-slate-500">Copy these promo codes to unlock savings in your shopping cart</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AVAILABLE_COUPONS.map(c => (
                  <div key={c.code} className="p-4 rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/30 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-black text-blue-700 text-sm bg-white px-2 py-0.5 rounded border border-blue-200">
                        {c.code}
                      </span>
                      <span className="font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        {c.disc}
                      </span>
                    </div>
                    <p className="font-medium text-slate-700">{c.desc}</p>
                    <p className="text-[10px] text-slate-400">Min Order Value: ₹{c.min}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SUPPORT */}
          {activeTab === 'support' && (
            <div className="space-y-4">
              <div className="border-b pb-3">
                <h2 className="text-lg font-bold text-slate-900">24x7 Customer Support</h2>
                <p className="text-xs text-slate-500">Submit an inquiry ticket or explore Help Center FAQs</p>
              </div>
              <p className="text-xs text-slate-600">
                Need assistance with an existing order, payment confirmation, or returns?
              </p>
              <Link
                to="/support"
                className="inline-block bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow"
              >
                Open Support Center
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ADD ADDRESS MODAL */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddAddress} className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-3 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b pb-2">Add New Address</h3>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={addressForm.fullName}
                onChange={e => setAddressForm({ ...addressForm, fullName: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={addressForm.phone}
                onChange={e => setAddressForm({ ...addressForm, phone: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Street / House No. *</label>
              <input
                type="text"
                required
                value={addressForm.street}
                onChange={e => setAddressForm({ ...addressForm, street: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-600 block mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={addressForm.city}
                  onChange={e => setAddressForm({ ...addressForm, city: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={addressForm.state}
                  onChange={e => setAddressForm({ ...addressForm, state: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Pincode *</label>
              <input
                type="text"
                required
                maxLength={6}
                value={addressForm.pincode}
                onChange={e => setAddressForm({ ...addressForm, pincode: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t">
              <button
                type="button"
                onClick={() => setShowAddressModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-blue-600 font-bold text-white shadow"
              >
                Save Address
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
