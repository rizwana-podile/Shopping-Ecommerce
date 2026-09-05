import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Store, 
  TrendingUp, 
  Package, 
  ShoppingBag, 
  Plus, 
  Boxes, 
  ArrowLeft,
  Check,
  Search
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const SellerDashboard = () => {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'products', 'orders'

  // Add Product form modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [productForm, setProductForm] = useState({
    title: '',
    brand: user?.sellerProfile?.storeName || 'My Brand',
    category: "Women's Fashion",
    subcategory: 'Kurtis',
    price: 1299,
    mrp: 2499,
    stock: 20,
    description: 'Authentic handcrafted merchant listing on ShopSphere marketplace.',
    sizes: 'S, M, L, XL',
    colors: 'Navy, Maroon, Black',
    images: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
  });
  const [submittingProduct, setSubmittingProduct] = useState(false);

  const fetchSellerData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/seller/analytics', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}` }
      });
      const json = await res.json();
      if (json.success) {
        setData(json);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellerData();
  }, []);

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setSubmittingProduct(true);
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        mrp: Number(productForm.mrp),
        stock: Number(productForm.stock),
        sizes: productForm.sizes.split(',').map(s => s.trim()),
        colors: productForm.colors.split(',').map(c => c.trim()),
        images: [productForm.images]
      };

      const res = await fetch('/api/seller/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (json.success) {
        setShowAddModal(false);
        fetchSellerData();
        addToast('Product listing submitted successfully!', 'success');
      } else {
        addToast(json.message, 'error');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSubmittingProduct(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { metrics, products = [], recentOrders = [] } = data || {};

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Strip */}
        <div className="bg-white p-6 rounded-2xl shadow-card border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-black text-slate-900">{metrics?.storeName || 'Merchant Store'}</h1>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                  Verified Seller
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">ShopSphere Seller Central Hub</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow transition flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>List New Product</span>
            </button>
            <Link
              to="/"
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs transition flex items-center space-x-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Store</span>
            </Link>
          </div>
        </div>

        {/* METRICS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <span className="text-xs font-bold uppercase text-slate-400">Total Net Revenue</span>
            <p className="text-2xl font-black text-slate-900 mt-1">₹{metrics?.totalRevenue?.toLocaleString('en-IN') || 0}</p>
            <span className="text-[11px] text-emerald-600 font-semibold">From your product sales</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <span className="text-xs font-bold uppercase text-slate-400">Units Sold</span>
            <p className="text-2xl font-black text-slate-900 mt-1">{metrics?.totalUnitsSold || 0}</p>
            <span className="text-[11px] text-blue-600 font-semibold">Shipped to customers</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <span className="text-xs font-bold uppercase text-slate-400">Active Listings</span>
            <p className="text-2xl font-black text-slate-900 mt-1">{metrics?.totalProducts || 0}</p>
            <span className="text-[11px] text-indigo-600 font-semibold">Products in your catalog</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <span className="text-xs font-bold uppercase text-slate-400">Low Stock SKUs</span>
            <p className="text-2xl font-black text-amber-600 mt-1">{metrics?.lowStockCount || 0}</p>
            <span className="text-[11px] text-amber-700 font-semibold">Needs warehouse replenishment</span>
          </div>
        </div>

        {/* TABS (Products / Orders) */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden">
          <div className="flex border-b border-slate-200 text-xs font-bold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3.5 border-b-2 transition ${
                activeTab === 'overview' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-600'
              }`}
            >
              My Products Catalog ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-3.5 border-b-2 transition ${
                activeTab === 'orders' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-600'
              }`}
            >
              Orders For My Items ({recentOrders.length})
            </button>
          </div>

          {/* TAB 1: PRODUCTS */}
          {activeTab === 'overview' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                    <th className="p-3.5">Product Title & SKU</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5 text-right">Price</th>
                    <th className="p-3.5 text-center">Remaining Stock</th>
                    <th className="p-3.5 text-center">Listing Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map(p => (
                    <tr key={p._id || p.id} className="hover:bg-slate-50">
                      <td className="p-3.5 flex items-center space-x-3">
                        <img src={p.images?.[0]} alt={p.title} className="w-10 h-10 object-cover rounded border" />
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1 max-w-sm">{p.title}</p>
                          <span className="text-[10px] text-slate-400 font-mono">SKU: {p.sku}</span>
                        </div>
                      </td>
                      <td className="p-3.5 font-semibold text-slate-600">{p.category}</td>
                      <td className="p-3.5 text-right font-bold text-slate-900">₹{p.price?.toLocaleString('en-IN')}</td>
                      <td className="p-3.5 text-center font-bold">{p.stock} units</td>
                      <td className="p-3.5 text-center">
                        <span className="px-2 py-0.5 rounded font-bold uppercase text-[10px] bg-emerald-100 text-emerald-800">
                          {p.approvalStatus || 'approved'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 2: ORDERS */}
          {activeTab === 'orders' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                    <th className="p-3.5">Order ID</th>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentOrders.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-slate-400">No customer orders for your products yet.</td>
                    </tr>
                  ) : (
                    recentOrders.map(o => (
                      <tr key={o._id || o.id} className="hover:bg-slate-50">
                        <td className="p-3.5 font-mono font-bold text-slate-900">{o.orderNumber}</td>
                        <td className="p-3.5 font-semibold text-slate-700">{o.customerName}</td>
                        <td className="p-3.5 font-bold text-blue-600">{o.orderStatus}</td>
                        <td className="p-3.5 text-right text-slate-500">
                          {new Date(o.createdAt).toLocaleDateString('en-IN')}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ADD VENDOR PRODUCT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateProduct} className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b pb-2">List New Product on ShopSphere</h3>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Product Title *</label>
              <input
                type="text"
                required
                value={productForm.title}
                onChange={e => setProductForm({ ...productForm, title: e.target.value })}
                placeholder="e.g. Handwoven Banarasi Silk Zari Kurti"
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Category</label>
                <select
                  value={productForm.category}
                  onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                  className="w-full p-2 border rounded-lg bg-slate-50"
                >
                  <option value="Women's Fashion">Women's Fashion</option>
                  <option value="Men's Fashion">Men's Fashion</option>
                  <option value="Jewellery">Jewellery</option>
                  <option value="Earrings">Earrings</option>
                  <option value="Shoes">Shoes</option>
                  <option value="Bags">Bags</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Subcategory</label>
                <input
                  type="text"
                  value={productForm.subcategory}
                  onChange={e => setProductForm({ ...productForm, subcategory: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Price (₹) *</label>
                <input
                  type="number"
                  required
                  value={productForm.price}
                  onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                  className="w-full p-2 border rounded-lg font-bold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">MRP (₹) *</label>
                <input
                  type="number"
                  required
                  value={productForm.mrp}
                  onChange={e => setProductForm({ ...productForm, mrp: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Initial Stock *</label>
                <input
                  type="number"
                  required
                  value={productForm.stock}
                  onChange={e => setProductForm({ ...productForm, stock: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Image URL</label>
              <input
                type="url"
                value={productForm.images}
                onChange={e => setProductForm({ ...productForm, images: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div className="flex items-center justify-end space-x-2 pt-3 border-t">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-slate-100 rounded-lg font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submittingProduct}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow"
              >
                {submittingProduct ? 'Publishing...' : 'Publish Listing'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
