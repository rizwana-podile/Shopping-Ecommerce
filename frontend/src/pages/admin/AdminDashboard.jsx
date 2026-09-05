import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Package, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  Building
} from 'lucide-react';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch('/api/admin/analytics', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
          }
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

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { metrics, charts } = data || { metrics: {}, charts: {} };

  // Calculate highest daily revenue for chart scaling
  const maxDaily = Math.max(...(charts?.dailyRevenue?.map(d => d.revenue) || [1]), 1000);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Executive Business Overview</h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Real-time marketplace revenue, volume, and fulfillment analytics</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-600 bg-white px-3 py-1.5 rounded-lg border shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Live Operations Synced</span>
        </div>
      </div>

      {/* TOP 4 HERO METRICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Gross Sales</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">
            ₹{metrics.totalSales?.toLocaleString('en-IN') || 0}
          </p>
          <span className="text-[11px] font-semibold text-emerald-600 flex items-center space-x-0.5 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Across all active customer orders</span>
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Orders</span>
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{metrics.totalOrders || 0}</p>
          <span className="text-[11px] font-semibold text-slate-500 mt-1 block">
            {metrics.pendingOrders} orders in fulfillment pipeline
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Registered Users</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{metrics.totalCustomers || 0}</p>
          <span className="text-[11px] font-semibold text-slate-500 mt-1 block">
            {metrics.totalSellers} active merchant stores
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Catalog Size</span>
            <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{metrics.totalProducts || 0}</p>
          <span className="text-[11px] font-semibold text-slate-500 mt-1 block">
            {metrics.lowStockCount} items low in stock
          </span>
        </div>
      </div>

      {/* FULFILLMENT STATUS STRIP */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Pending Fulfillment</span>
          <span className="text-lg font-black text-amber-600">{metrics.pendingOrders}</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Delivered Orders</span>
          <span className="text-lg font-black text-emerald-600">{metrics.deliveredOrders}</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Cancelled Orders</span>
          <span className="text-lg font-black text-rose-600">{metrics.cancelledOrders}</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Return Inquiries</span>
          <span className="text-lg font-black text-amber-700">{metrics.returnOrders}</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Low Stock Items</span>
          <span className="text-lg font-black text-rose-600">{metrics.lowStockCount}</span>
        </div>
      </div>

      {/* CHARTS: REVENUE TREND (LAST 7 DAYS) & CATEGORY BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Daily Revenue Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Revenue Trend (Last 7 Days)</h2>
              <p className="text-xs text-slate-500">Calculated from confirmed customer orders in the database</p>
            </div>
          </div>

          {/* Pure CSS / SVG responsive bar visualization */}
          <div className="h-60 flex items-end justify-between gap-3 pt-6 px-2">
            {charts.dailyRevenue?.map((day, idx) => {
              const heightPercent = Math.max(8, Math.round((day.revenue / maxDaily) * 100));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="text-[10px] font-bold text-slate-400 group-hover:text-blue-600 transition">
                    ₹{day.revenue > 0 ? (day.revenue > 999 ? (day.revenue/1000).toFixed(1) + 'k' : day.revenue) : '0'}
                  </div>
                  <div className="w-full max-w-[42px] bg-slate-100 rounded-t-lg overflow-hidden flex items-end justify-center h-44">
                    <div
                      className="w-full bg-blue-600 group-hover:bg-amber-400 rounded-t-lg transition-all duration-500 shadow-sm"
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 truncate w-full text-center">
                    {day.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Performance Breakdown */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="border-b pb-3">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Sales by Category</h2>
            <p className="text-xs text-slate-500">Top revenue generating categories</p>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {charts.categoryPerformance?.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No category sales recorded yet</p>
            ) : (
              charts.categoryPerformance?.map((cat, idx) => (
                <div key={idx} className="text-xs space-y-1">
                  <div className="flex justify-between font-semibold text-slate-800">
                    <span>{cat.category}</span>
                    <span className="font-bold">₹{cat.revenue?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{
                        width: `${Math.min(100, Math.round((cat.revenue / (metrics.totalSales || 1)) * 100))}%`
                      }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* TOP SELLING PRODUCTS TABLE */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Top Velocity Products</h2>
            <p className="text-xs text-slate-500">Items with highest customer purchase volume</p>
          </div>
          <Link to="/admin/products" className="text-xs font-bold text-blue-600 hover:underline">
            Manage Catalog
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                <th className="p-3">Product</th>
                <th className="p-3">Brand</th>
                <th className="p-3 text-right">Price</th>
                <th className="p-3 text-center">Remaining Stock</th>
                <th className="p-3 text-right">Units Sold</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {charts.topProducts?.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="p-3 flex items-center space-x-3">
                    <img src={p.image} alt={p.title} className="w-10 h-10 object-cover rounded border" />
                    <span className="font-bold text-slate-900 truncate max-w-sm">{p.title}</span>
                  </td>
                  <td className="p-3 font-semibold text-slate-600">{p.brand}</td>
                  <td className="p-3 text-right font-bold text-slate-900">₹{p.price?.toLocaleString('en-IN')}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      p.stock <= 5 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {p.stock} units
                    </span>
                  </td>
                  <td className="p-3 text-right font-black text-blue-600">{p.unitsSold} units</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
