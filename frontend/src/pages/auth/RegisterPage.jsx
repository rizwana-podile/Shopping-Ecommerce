import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Lock, Mail, User, Phone, Store } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const RegisterPage = () => {
  const [role, setRole] = useState('customer'); // 'customer' or 'seller'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [storeName, setStoreName] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      addToast('Please fill all mandatory fields', 'warning');
      return;
    }

    setLoading(true);
    const res = await register({
      name,
      email,
      phone,
      password,
      role,
      sellerProfile: role === 'seller' ? { storeName } : undefined
    });
    setLoading(false);

    if (res.success) {
      addToast(`Account created successfully! Welcome to ShopSphere, ${name}!`, 'success');
      if (role === 'seller') navigate('/seller');
      else navigate('/');
    } else {
      addToast(res.message, 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="max-w-md w-full space-y-6">
        <div className="bg-white rounded-2xl p-8 shadow-card border border-slate-200 space-y-6">
          <div className="text-center space-y-1">
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                S
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">ShopSphere</span>
            </Link>
            <h1 className="text-lg font-bold text-slate-900 pt-2">Create your account</h1>
            <p className="text-xs text-slate-500">Join millions of satisfied shoppers across India</p>
          </div>

          {/* Role selector tab */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`py-2 rounded-lg transition ${
                role === 'customer' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
              }`}
            >
              Customer Account
            </button>
            <button
              type="button"
              onClick={() => setRole('seller')}
              className={`py-2 rounded-lg transition ${
                role === 'seller' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600'
              }`}
            >
              Sell on ShopSphere
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full p-2.5 pl-9 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Email Address *</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full p-2.5 pl-9 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Mobile Number</label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full p-2.5 pl-9 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium"
                />
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            {role === 'seller' && (
              <div>
                <label className="font-bold text-slate-700 block mb-1">Merchant Store Name *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={storeName}
                    onChange={e => setStoreName(e.target.value)}
                    placeholder="e.g. Royal Silks & Jewellery"
                    className="w-full p-2.5 pl-9 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium"
                  />
                  <Store className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>
            )}

            <div>
              <label className="font-bold text-slate-700 block mb-1">Password *</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full p-2.5 pl-9 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] text-xs flex items-center justify-center space-x-2"
            >
              {loading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>REGISTER NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-blue-600 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
