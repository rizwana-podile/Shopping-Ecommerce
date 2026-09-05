import React, { useState, useEffect } from 'react';
import { 
  Boxes, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Plus, 
  Search 
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const AdminInventory = () => {
  const { addToast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState('all'); // 'all', 'low', 'out'

  // Inline restock modal
  const [restockProduct, setRestockProduct] = useState(null);
  const [restockQty, setRestockQty] = useState(25);
  const [updating, setUpdating] = useState(false);

  const fetchInventory = async () => {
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
    fetchInventory();
  }, []);

  const handleRestockSubmit = async (e) => {
    e.preventDefault();
    if (!restockProduct) return;
    setUpdating(true);

    try {
      const newStock = Number(restockProduct.stock) + Number(restockQty);
      const res = await fetch(`/api/admin/inventory/${restockProduct._id || restockProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({ stock: newStock })
      });
      const data = await res.json();
      if (data.success) {
        setProducts(prev => prev.map(p => (p._id || p.id) === (restockProduct._id || restockProduct.id) ? data.product : p));
        setRestockProduct(null);
        addToast(`Restocked ${restockProduct.title} with +${restockQty} units!`, 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setUpdating(false);
    }
  };

  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= (p.reorderLevel || 5)).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  const filteredProducts = products.filter(p => {
    if (stockFilter === 'low' && !(p.stock > 0 && p.stock <= (p.reorderLevel || 5))) return false;
    if (stockFilter === 'out' && p.stock !== 0) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!p.title.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Inventory Health & Warehouse Stock</h1>
          <p className="text-xs text-slate-500 font-medium">Monitor SKU replenishment thresholds, reserved items and stock alerts</p>
        </div>
      </div>

      {/* Alert KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setStockFilter('all')}
          className={`p-4 rounded-2xl border text-left transition ${
            stockFilter === 'all' ? 'bg-blue-50/70 border-blue-600 shadow-sm' : 'bg-white border-slate-200'
          }`}
        >
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Tracked SKUs</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{products.length}</p>
          <span className="text-[11px] text-slate-500">Across central and vendor catalogs</span>
        </button>

        <button
          onClick={() => setStockFilter('low')}
          className={`p-4 rounded-2xl border text-left transition ${
            stockFilter === 'low' ? 'bg-amber-50 border-amber-500 shadow-sm' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Low Stock Alert</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-black text-amber-900 mt-1">{lowStockCount}</p>
          <span className="text-[11px] text-amber-700">Stock below reorder point (≤ 5 units)</span>
        </button>

        <button
          onClick={() => setStockFilter('out')}
          className={`p-4 rounded-2xl border text-left transition ${
            stockFilter === 'out' ? 'bg-rose-50 border-rose-500 shadow-sm' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Out of Stock</span>
            <XCircle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-black text-rose-900 mt-1">{outOfStockCount}</p>
          <span className="text-[11px] text-rose-700">Needs immediate replenishment</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search SKU or product title..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full p-2 pl-8 border rounded-lg"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>

        <button
          onClick={fetchInventory}
          className="p-2 rounded-lg border text-slate-600 hover:bg-slate-50 flex items-center space-x-1 font-semibold"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                <th className="p-3.5">SKU & Item</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5 text-center">Available Stock</th>
                <th className="p-3.5 text-center">Reorder Threshold</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p) => {
                const isLow = p.stock > 0 && p.stock <= (p.reorderLevel || 5);
                const isOut = p.stock === 0;

                return (
                  <tr key={p._id || p.id} className="hover:bg-slate-50 transition">
                    <td className="p-3.5 flex items-center space-x-3">
                      <img src={p.images?.[0]} alt={p.title} className="w-10 h-10 object-cover rounded border" />
                      <div>
                        <p className="font-bold text-slate-900 line-clamp-1 max-w-sm">{p.title}</p>
                        <span className="text-[10px] text-slate-500 font-mono font-bold">SKU: {p.sku}</span>
                      </div>
                    </td>
                    <td className="p-3.5 font-semibold text-slate-600">{p.category}</td>
                    <td className="p-3.5 text-center font-black text-sm text-slate-900">{p.stock}</td>
                    <td className="p-3.5 text-center font-semibold text-slate-500">{p.reorderLevel || 5} units</td>
                    <td className="p-3.5 text-center">
                      {isOut ? (
                        <span className="px-2 py-0.5 rounded font-bold uppercase text-[10px] bg-rose-100 text-rose-800">
                          Out of Stock
                        </span>
                      ) : isLow ? (
                        <span className="px-2 py-0.5 rounded font-bold uppercase text-[10px] bg-amber-100 text-amber-800">
                          Low Stock
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded font-bold uppercase text-[10px] bg-emerald-100 text-emerald-800">
                          Adequate
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => {
                          setRestockProduct(p);
                          setRestockQty(25);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold transition flex items-center space-x-1 ml-auto"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Restock</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* RESTOCK MODAL */}
      {restockProduct && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleRestockSubmit} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b pb-2">
              Restock SKU: {restockProduct.sku}
            </h3>
            <div>
              <p className="font-bold text-slate-800 line-clamp-1">{restockProduct.title}</p>
              <p className="text-slate-500 text-[11px] mt-1">Current Stock: <b>{restockProduct.stock} units</b></p>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Add Stock Quantity</label>
              <input
                type="number"
                min={1}
                required
                value={restockQty}
                onChange={e => setRestockQty(e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm font-bold bg-white"
              />
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setRestockProduct(null)}
                className="px-4 py-2 bg-slate-100 rounded-lg font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updating}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow"
              >
                {updating ? 'Updating...' : 'Confirm Restock'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminInventory;
