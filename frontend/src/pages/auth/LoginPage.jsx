import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ShoppingBag, 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  Mail, 
  User, 
  Store, 
  Truck,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const DEMO_ACCOUNTS = [
  { role: 'Customer', email: 'customer@shopsphere.com', pass: 'customer123', icon: User, color: 'bg-blue-50 border-blue-200 text-blue-800' },
  { role: 'Admin', email: 'admin@shopsphere.com', pass: 'admin123', icon: ShieldCheck, color: 'bg-purple-50 border-purple-200 text-purple-800' },
  { role: 'Seller', email: 'seller@shopsphere.com', pass: 'seller123', icon: Store, color: 'bg-indigo-50 border-indigo-200 text-indigo-800' },
  { role: 'Delivery Agent', email: 'delivery@shopsphere.com', pass: 'delivery123', icon: Truck, color: 'bg-emerald-50 border-emerald-200 text-emerald-800' }
];

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from?.pathname || '/';

  const handleQuickFill = (acc) => {
    setEmail(acc.email);
    setPassword(acc.pass);
    addToast(`Filled demo credentials for ${acc.role}`, 'info');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      addToast('Please enter both email and password', 'warning');
      return;
    }

    setLoading(true);
    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      addToast(`Welcome back, ${res.user.name}!`, 'success');
      if (res.user.role === 'admin') navigate('/admin');
      else if (res.user.role === 'seller') navigate('/seller');
      else if (res.user.role === 'delivery') navigate('/delivery');
      else navigate(redirectPath);
    } else {
      addToast(res.message, 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="max-w-md w-full space-y-6">
        {/* Card */}
        <div className="bg-white rounded-2xl p-8 shadow-card border border-slate-200 space-y-6">
          <div className="text-center space-y-1">
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                S
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">ShopSphere</span>
            </Link>
            <h1 className="text-lg font-bold text-slate-900 pt-2">Sign in to your account</h1>
            <p className="text-xs text-slate-500">Access your orders, wishlist and personalized recommendations</p>
          </div>

          {/* QUICK FILL DEMO CREDENTIALS SECTION */}
          <div className="space-y-2">
            <div className="flex items-center space-x-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>One-Click Demo Profiles</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {DEMO_ACCOUNTS.map(acc => {
                const Icon = acc.icon;
                return (
                  <button
                    key={acc.role}
                    type="button"
                    onClick={() => handleQuickFill(acc)}
                    className={`p-2 rounded-xl border flex items-center space-x-2 text-left font-bold transition hover:shadow-sm ${acc.color}`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{acc.role}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="flex-shrink mx-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">Or with email</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Email Address</label>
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
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-slate-700">Password</label>
                <span className="text-[11px] text-blue-600 hover:underline cursor-pointer">Forgot password?</span>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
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
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>SIGN IN</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-blue-600 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
