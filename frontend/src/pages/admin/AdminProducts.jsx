import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  AlertCircle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const CATEGORIES_LIST = [
  "Women's Fashion", "Men's Fashion", "Kids", "Jewellery", 
  "Earrings", "Shoes", "Bags", "Watches", "Beauty", "Electronics", "Home & Living"
];

const AdminProducts = () => {
  const { addToast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    sku: '',
    brand: '',
    category: "Women's Fashion",
    subcategory: 'Kurtis',
    price: '',
    mrp: '',
    stock: 20,
    description: '',
    sizes: 'S, M, L, XL',
    colors: 'Black, Blue, White',
    images: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
  });

  const fetchAdminProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}` }
      });
      const data = await res.json();
      if (data.success) {
        setProducts(data.products || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminProducts();
  }, []);

  const handleOpenAdd = () => {
    setEditingProductId(null);
    setFormData({
      title: '',
      sku: `SPH-ADM-${Math.floor(1000 + Math.random() * 9000)}`,
      brand: 'ShopSphere Brand',
      category: "Women's Fashion",
      subcategory: 'Kurtis',
      price: 1499,
      mrp: 2999,
      stock: 25,
      description: 'Authentic high quality product curated for the marketplace.',
      sizes: 'S, M, L, XL',
      colors: 'Black, Blue, White',
      images: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
    });
    setShowModal(true);
  };

  const handleOpenEdit = (p) => {
    setEditingProductId(p._id || p.id);
    setFormData({
      title: p.title,
      sku: p.sku,
      brand: p.brand,
      category: p.category,
      subcategory: p.subcategory,
      price: p.price,
      mrp: p.mrp,
      stock: p.stock,
      description: p.description,
      sizes: p.sizes ? p.sizes.join(', ') : '',
      colors: p.colors ? p.colors.join(', ') : '',
      images: p.images ? p.images[0] : ''
    });
    setShowModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      price: Number(formData.price),
      mrp: Number(formData.mrp),
      stock: Number(formData.stock),
      sizes: formData.sizes.split(',').map(s => s.trim()),
      colors: formData.colors.split(',').map(c => c.trim()),
      images: [formData.images]
    };

    try {
      const url = editingProductId ? `/api/admin/products/${editingProductId}` : '/api/admin/products';
      const method = editingProductId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        fetchAdminProducts();
        addToast(`Product ${editingProductId ? 'updated' : 'added'} successfully!`, 'success');
      } else {
        addToast(data.message, 'error');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product from the marketplace?')) return;
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}` }
      });
      const data = await res.json();
      if (data.success) {
        setProducts(prev => prev.filter(p => (p._id || p.id) !== id));
        addToast('Product deleted', 'info');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleApproval = async (id, status) => {
    try {
      const res = await fetch(`/api/admin/products/${id}/approval`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setProducts(prev => prev.map(p => (p._id || p.id) === id ? { ...p, approvalStatus: status } : p));
        addToast(`Product marked as ${status}`, 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const filteredProducts = products.filter(p => {
    if (categoryFilter && p.category !== categoryFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchSku = p.sku.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      if (!matchTitle && !matchSku && !matchBrand) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Catalog Management</h1>
          <p className="text-xs text-slate-500 font-medium">Add, edit, moderate seller submissions & update prices</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition flex items-center space-x-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter row */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search by title, SKU, brand..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full p-2 pl-8 border rounded-lg"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>

        <div className="flex items-center space-x-2">
          <span className="font-bold text-slate-600">Category:</span>
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="p-2 border rounded-lg bg-white"
          >
            <option value="">All Categories ({products.length})</option>
            {CATEGORIES_LIST.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                <th className="p-3.5">Product & SKU</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5 text-right">Price / MRP</th>
                <th className="p-3.5 text-center">Stock</th>
                <th className="p-3.5 text-center">Moderation</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p) => {
                const prodId = p._id || p.id;
                return (
                  <tr key={prodId} className="hover:bg-slate-50 transition">
                    <td className="p-3.5 flex items-center space-x-3">
                      <img src={p.images?.[0]} alt={p.title} className="w-12 h-12 object-cover rounded border" />
                      <div>
                        <p className="font-bold text-slate-900 line-clamp-1 max-w-sm">{p.title}</p>
                        <span className="text-[10px] text-slate-400 font-mono">SKU: {p.sku} | {p.brand}</span>
                      </div>
                    </td>
                    <td className="p-3.5 font-semibold text-slate-600">
                      {p.category}
                      <span className="text-[10px] text-slate-400 block">{p.subcategory}</span>
                    </td>
                    <td className="p-3.5 text-right font-black text-slate-900">
                      ₹{p.price?.toLocaleString('en-IN')}
                      <span className="text-[10px] text-slate-400 line-through block font-normal">₹{p.mrp}</span>
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        p.stock <= 5 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                        p.approvalStatus === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                        p.approvalStatus === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.approvalStatus || 'approved'}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                      {p.approvalStatus === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApproval(prodId, 'approved')}
                            className="p-1.5 rounded bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                            title="Approve Listing"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleApproval(prodId, 'rejected')}
                            className="p-1.5 rounded bg-rose-100 text-rose-700 hover:bg-rose-200"
                            title="Reject Listing"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1.5 rounded bg-slate-100 text-slate-600 hover:bg-slate-200"
                        title="Edit Product"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(prodId)}
                        className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-100"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSaveProduct} className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b pb-2">
              {editingProductId ? 'Edit Product' : 'Add New Marketplace Product'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">SKU *</label>
                <input
                  type="text"
                  required
                  value={formData.sku}
                  onChange={e => setFormData({ ...formData, sku: e.target.value })}
                  className="w-full p-2 border rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Brand *</label>
                <input
                  type="text"
                  required
                  value={formData.brand}
                  onChange={e => setFormData({ ...formData, brand: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Category *</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-2 border rounded-lg bg-slate-50"
                >
                  {CATEGORIES_LIST.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Subcategory</label>
                <input
                  type="text"
                  value={formData.subcategory}
                  onChange={e => setFormData({ ...formData, subcategory: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Selling Price (₹) *</label>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Original MRP (₹) *</label>
                <input
                  type="number"
                  required
                  value={formData.mrp}
                  onChange={e => setFormData({ ...formData, mrp: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Stock Quantity *</label>
                <input
                  type="number"
                  required
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Image URL</label>
                <input
                  type="url"
                  value={formData.images}
                  onChange={e => setFormData({ ...formData, images: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Available Sizes (Comma separated)</label>
                <input
                  type="text"
                  value={formData.sizes}
                  onChange={e => setFormData({ ...formData, sizes: e.target.value })}
                  placeholder="S, M, L, XL"
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-slate-100 rounded-lg font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 font-bold text-white rounded-lg shadow"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
