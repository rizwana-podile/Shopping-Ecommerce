import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Bell, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Shield, 
  Store, 
  Truck, 
  LogOut, 
  Package, 
  HelpCircle,
  Clock,
  TrendingUp,
  Compass
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNotifications } from '../../context/NotificationContext';
import NotificationDropdown from './NotificationDropdown';

const POPULAR_SEARCHES = ['Anarkali Kurta', 'Kundan Choker', 'Air Max Sneakers', 'Smartwatch', 'Saree', 'TWS Earbuds'];

const Navbar = () => {
  const { user, isAuthenticated, logout, role, login } = useAuth();
  const { totalItemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { unreadCount } = useNotifications();

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopsphere_recent_searches') || '[]');
    } catch {
      return [];
    }
  });

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const searchBoxRef = useRef(null);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setIsNotifOpen(false);
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    setIsSearchFocused(false);
  }, [location.pathname]);

  // Click outside listener for search suggestions and user menu
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch search suggestions debounced
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products/search/suggestions?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        if (data.success) {
          setSuggestions(data.suggestions || []);
        }
      } catch (err) {
        console.error(err);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;

    // Save to recent searches
    const updated = [searchQuery.trim(), ...recentSearches.filter(s => s !== searchQuery.trim())].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('shopsphere_recent_searches', JSON.stringify(updated));

    setIsSearchFocused(false);
    navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleSuggestionClick = (keyword) => {
    setSearchQuery(keyword);
    const updated = [keyword, ...recentSearches.filter(s => s !== keyword)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('shopsphere_recent_searches', JSON.stringify(updated));
    setIsSearchFocused(false);
    navigate(`/products?keyword=${encodeURIComponent(keyword)}`);
  };

  const clearRecentSearches = (e) => {
    e.stopPropagation();
    setRecentSearches([]);
    localStorage.removeItem('shopsphere_recent_searches');
  };

  // Quick Role Switching for Demonstration
  const handleSwitchDemoRole = async (targetRole) => {
    try {
      const emailMap = {
        admin: 'admin@shopsphere.com',
        seller: 'seller@shopsphere.com',
        customer: 'customer@shopsphere.com',
        delivery: 'delivery@shopsphere.com'
      };
      const passMap = {
        admin: 'admin123',
        seller: 'seller123',
        customer: 'customer123',
        delivery: 'delivery123'
      };
      await login(emailMap[targetRole], passMap[targetRole]);
      setIsUserMenuOpen(false);
      if (targetRole === 'admin') navigate('/admin');
      else if (targetRole === 'seller') navigate('/seller');
      else if (targetRole === 'delivery') navigate('/delivery');
      else navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#2874f0] text-white shadow-nav">
      {/* Top Banner Utility Bar */}
      <div className="bg-[#1c54b2] text-[11px] font-medium py-1 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-blue-100">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Great Indian Shopping Festival is Live! Up to 70% OFF</span>
            </span>
            <span className="text-blue-300">|</span>
            <span>Free Express Delivery on Orders ₹999+</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/support" className="hover:text-white transition">24x7 Customer Help</Link>
            <span className="text-blue-300">|</span>
            <span className="font-semibold text-white">Helpline: 1800-266-9999</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Mobile menu toggle & Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg hover:bg-white/10 text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link to="/" className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-white text-blue-600 flex items-center justify-center font-black text-xl shadow-md tracking-tighter">
              S<span className="text-amber-500">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white flex items-center">
                Shop<span className="text-amber-300">Sphere</span>
              </span>
              <span className="text-[9px] text-blue-100 italic -mt-1 font-semibold flex items-center space-x-0.5">
                <span>Explore</span>
                <span className="text-amber-300 font-bold">Plus+</span>
              </span>
            </div>
          </Link>
        </div>

        {/* Search Bar with Autocomplete & History */}
        <div ref={searchBoxRef} className="flex-1 max-w-2xl relative hidden sm:block">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search for 100+ products, brands, jewellery, sarees and more..."
              className="w-full bg-white text-slate-800 placeholder-slate-400 pl-4 pr-11 py-2 rounded-lg text-sm font-medium shadow-inner focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
            />
            <button
              type="submit"
              className="absolute right-1 px-3 py-1.5 text-blue-600 hover:text-blue-800 transition"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 text-slate-800 overflow-hidden z-50 animate-in fade-in duration-100">
              {/* Dynamic Search Suggestions */}
              {suggestions.length > 0 && (
                <div className="p-2 divide-y divide-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                    Matching Products
                  </div>
                  {suggestions.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setIsSearchFocused(false);
                        navigate(`/products/${item.id}`);
                      }}
                      className="flex items-center space-x-3 p-2 hover:bg-blue-50/60 rounded-lg cursor-pointer transition"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-10 h-10 object-cover rounded bg-slate-100"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">{item.title}</p>
                        <p className="text-[11px] text-slate-500">
                          in <span className="text-blue-600 font-medium">{item.category}</span>
                        </p>
                      </div>
                      <span className="text-xs font-bold text-slate-900">₹{item.price?.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Recent Searches */}
              {recentSearches.length > 0 && suggestions.length === 0 && (
                <div className="p-3 border-b border-slate-100">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Recent Searches</span>
                    </span>
                    <button onClick={clearRecentSearches} className="text-blue-600 hover:underline">
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => handleSuggestionClick(term)}
                        className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-full flex items-center space-x-1"
                      >
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Searches */}
              {suggestions.length === 0 && (
                <div className="p-3 bg-slate-50/70">
                  <div className="flex items-center space-x-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    <TrendingUp className="w-3 h-3 text-amber-500" />
                    <span>Popular Searches</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        onClick={() => handleSuggestionClick(term)}
                        className="text-xs bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-700 px-2.5 py-1 rounded-full transition"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Controls (Notifications, Wishlist, Cart, Profile/Auth) */}
        <div className="flex items-center space-x-2 sm:space-x-5">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2 rounded-lg hover:bg-white/10 transition text-white"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-amber-400 text-slate-900 text-[10px] font-black rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            <NotificationDropdown isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
          </div>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative p-2 rounded-lg hover:bg-white/10 transition text-white hidden sm:flex items-center"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="flex items-center space-x-2 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg transition border border-white/20"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-amber-400 text-slate-900 text-[10px] font-extrabold rounded-full flex items-center justify-center shadow">
                  {totalItemsCount}
                </span>
              )}
            </div>
            <span className="text-xs font-bold hidden md:inline">Cart</span>
          </Link>

          {/* User Profile / Portal Menu */}
          <div ref={userMenuRef} className="relative">
            {isAuthenticated ? (
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 p-1.5 rounded-lg hover:bg-white/10 transition"
              >
                <img
                  src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                  alt={user.name}
                  className="w-7 h-7 rounded-full bg-white object-cover border border-white/40"
                />
                <span className="text-xs font-semibold max-w-[90px] truncate hidden lg:inline">
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-white text-blue-600 hover:bg-amber-300 hover:text-slate-900 px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm"
              >
                Login
              </Link>
            )}

            {/* Profile Dropdown Menu */}
            {isUserMenuOpen && isAuthenticated && (
              <div className="absolute right-0 mt-2.5 w-64 bg-white rounded-xl shadow-2xl border border-slate-200 text-slate-800 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-100">
                <div className="p-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                  <div className="flex items-center space-x-2.5">
                    <img
                      src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                      alt={user.name}
                      className="w-9 h-9 rounded-full bg-white/20 p-0.5 border border-white/40"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{user.name}</p>
                      <p className="text-[10px] text-blue-100 truncate">{user.email}</p>
                      <span className="inline-block mt-0.5 uppercase tracking-wider text-[9px] font-black bg-amber-400 text-slate-900 px-1.5 py-0.2 rounded">
                        {user.role}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="py-2 text-xs divide-y divide-slate-100">
                  <div className="py-1">
                    <Link
                      to="/profile"
                      className="flex items-center space-x-2.5 px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium"
                    >
                      <User className="w-4 h-4 text-blue-600" />
                      <span>My Profile & Addresses</span>
                    </Link>
                    <Link
                      to="/orders"
                      className="flex items-center space-x-2.5 px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium"
                    >
                      <Package className="w-4 h-4 text-blue-600" />
                      <span>Orders & Tracking</span>
                    </Link>
                    <Link
                      to="/wishlist"
                      className="flex items-center space-x-2.5 px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium"
                    >
                      <Heart className="w-4 h-4 text-rose-500" />
                      <span>My Wishlist ({wishlistCount})</span>
                    </Link>
                  </div>

                  {/* Portals based on role */}
                  <div className="py-1 bg-slate-50/60">
                    <div className="px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Workspaces
                    </div>
                    {role === 'admin' && (
                      <Link
                        to="/admin"
                        className="flex items-center space-x-2.5 px-4 py-2 hover:bg-blue-50 text-blue-700 font-bold"
                      >
                        <Shield className="w-4 h-4 text-blue-600" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}
                    {(role === 'seller' || role === 'admin') && (
                      <Link
                        to="/seller"
                        className="flex items-center space-x-2.5 px-4 py-2 hover:bg-indigo-50 text-indigo-700 font-bold"
                      >
                        <Store className="w-4 h-4 text-indigo-600" />
                        <span>Seller Vendor Hub</span>
                      </Link>
                    )}
                    {(role === 'delivery' || role === 'admin') && (
                      <Link
                        to="/delivery"
                        className="flex items-center space-x-2.5 px-4 py-2 hover:bg-emerald-50 text-emerald-700 font-bold"
                      >
                        <Truck className="w-4 h-4 text-emerald-600" />
                        <span>Delivery Operations</span>
                      </Link>
                    )}
                  </div>

                  {/* 1-Click Role Switcher for Demonstration */}
                  <div className="py-1 bg-amber-50/50">
                    <div className="px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 flex items-center justify-between">
                      <span>Demo Role Switcher</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 px-3 py-1">
                      <button
                        onClick={() => handleSwitchDemoRole('customer')}
                        className={`text-[10px] py-1 px-2 rounded text-left font-semibold ${role === 'customer' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-700 hover:bg-slate-50'}`}
                      >
                        Customer
                      </button>
                      <button
                        onClick={() => handleSwitchDemoRole('admin')}
                        className={`text-[10px] py-1 px-2 rounded text-left font-semibold ${role === 'admin' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-700 hover:bg-slate-50'}`}
                      >
                        Admin
                      </button>
                      <button
                        onClick={() => handleSwitchDemoRole('seller')}
                        className={`text-[10px] py-1 px-2 rounded text-left font-semibold ${role === 'seller' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-700 hover:bg-slate-50'}`}
                      >
                        Seller
                      </button>
                      <button
                        onClick={() => handleSwitchDemoRole('delivery')}
                        className={`text-[10px] py-1 px-2 rounded text-left font-semibold ${role === 'delivery' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-700 hover:bg-slate-50'}`}
                      >
                        Delivery
                      </button>
                    </div>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/support"
                      className="flex items-center space-x-2.5 px-4 py-2 hover:bg-slate-50 text-slate-700"
                    >
                      <HelpCircle className="w-4 h-4 text-slate-500" />
                      <span>24x7 Help Center</span>
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full flex items-center space-x-2.5 px-4 py-2 hover:bg-rose-50 text-rose-600 text-left font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Bar Row */}
      <div className="px-4 pb-2.5 sm:hidden">
        <form onSubmit={handleSearchSubmit} className="relative flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, brands, jewellery..."
            className="w-full bg-white text-slate-800 placeholder-slate-400 pl-3 pr-10 py-1.5 rounded-md text-xs font-medium focus:outline-none"
          />
          <button type="submit" className="absolute right-2 text-blue-600">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 md:hidden flex">
          <div className="w-4/5 max-w-xs bg-white h-full text-slate-800 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-200">
            <div>
              <div className="p-4 bg-blue-600 text-white flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-white text-blue-600 flex items-center justify-center font-bold">
                    SS
                  </div>
                  <span className="font-extrabold text-base">ShopSphere</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {isAuthenticated ? (
                <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center space-x-2">
                  <img
                    src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{user.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase">{user.role}</p>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">Welcome Guest</span>
                  <Link
                    to="/login"
                    className="text-xs font-bold bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Login
                  </Link>
                </div>
              )}

              <div className="p-3 space-y-1 text-sm font-medium">
                <Link to="/products" className="block py-2 px-3 rounded hover:bg-slate-100">All Products Catalog</Link>
                <Link to="/category/women" className="block py-2 px-3 rounded hover:bg-slate-100">Women's Fashion</Link>
                <Link to="/category/men" className="block py-2 px-3 rounded hover:bg-slate-100">Men's Fashion</Link>
                <Link to="/category/kids" className="block py-2 px-3 rounded hover:bg-slate-100">Kids & Toys</Link>
                <Link to="/category/jewellery" className="block py-2 px-3 rounded hover:bg-slate-100">Jewellery & Earrings</Link>
                <Link to="/category/shoes" className="block py-2 px-3 rounded hover:bg-slate-100">Footwear</Link>
                <Link to="/orders" className="block py-2 px-3 rounded hover:bg-slate-100">My Orders & Tracking</Link>
                <Link to="/wishlist" className="block py-2 px-3 rounded hover:bg-slate-100">Wishlist ({wishlistCount})</Link>
                <Link to="/support" className="block py-2 px-3 rounded hover:bg-slate-100">Help & Support</Link>
              </div>

              {/* Mobile Role Portals */}
              <div className="p-3 border-t border-slate-200">
                <p className="text-[11px] font-bold uppercase text-slate-400 mb-2">Staff & Vendor Portals</p>
                <div className="space-y-1 text-xs">
                  <Link to="/admin" className="block py-1.5 px-3 rounded bg-slate-50 hover:bg-blue-50 text-blue-700 font-semibold">Admin Portal</Link>
                  <Link to="/seller" className="block py-1.5 px-3 rounded bg-slate-50 hover:bg-indigo-50 text-indigo-700 font-semibold">Seller Hub</Link>
                  <Link to="/delivery" className="block py-1.5 px-3 rounded bg-slate-50 hover:bg-emerald-50 text-emerald-700 font-semibold">Delivery Operations</Link>
                </div>
              </div>
            </div>

            {isAuthenticated && (
              <div className="p-4 border-t border-slate-200">
                <button
                  onClick={logout}
                  className="w-full py-2 px-4 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs flex items-center justify-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
          <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)} />
        </div>
      )}
    </header>
  );
};

export default Navbar;
