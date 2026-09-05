import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Boxes, 
  ShoppingBag, 
  Users, 
  Tag, 
  HelpCircle, 
  ArrowLeft, 
  ShieldCheck,
  Store,
  Truck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { path: '/admin', label: 'Overview Analytics', icon: LayoutDashboard, exact: true },
  { path: '/admin/products', label: 'Product Catalog', icon: Package },
  { path: '/admin/inventory', label: 'Inventory & Stock', icon: Boxes },
  { path: '/admin/orders', label: 'Order Fulfillment', icon: ShoppingBag },
  { path: '/admin/users', label: 'Users & Sellers', icon: Users }
];

const AdminLayout = () => {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col justify-between">
        <div>
          {/* Brand header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black">
                SS
              </div>
              <div>
                <span className="font-extrabold text-sm block">ShopSphere Ops</span>
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Enterprise Admin</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-3 space-y-1 text-xs font-semibold">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact 
                ? location.pathname === item.path 
                : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Switcher & Return to Store */}
        <div className="p-4 border-t border-slate-800 space-y-2 text-xs">
          <div className="p-2.5 rounded-lg bg-slate-800/80 text-slate-300">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Signed in as:</p>
            <p className="font-bold text-white truncate">{user?.name}</p>
            <span className="text-[9px] text-amber-400 font-bold uppercase">Root Administrator</span>
          </div>

          <Link
            to="/"
            className="flex items-center justify-center space-x-2 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Customer Store</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin Content View */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
