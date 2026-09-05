import React, { useState, useEffect } from 'react';
import { Users, Shield, Store, Truck, Check, X, Ban, Search } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const AdminUsers = () => {
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('all');
  const [search, setSearch] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}` }
      });
      const data = await res.json();
      if (data.success) {
        setUsers(data.users || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdateSeller = async (userId, status) => {
    try {
      const res = await fetch(`/api/admin/sellers/${userId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setUsers(prev => prev.map(u => (u._id || u.id) === userId ? data.seller : u));
        addToast(`Seller store marked as ${status}`, 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const filteredUsers = users.filter(u => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Platform Users & Merchant Directory</h1>
        <p className="text-xs text-slate-500 font-medium">Manage customer accounts, verify seller stores, and oversee delivery agents</p>
      </div>

      {/* Role filter buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2">
          {['all', 'customer', 'seller', 'delivery', 'admin'].map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider transition ${
                roleFilter === r ? 'bg-blue-600 text-white shadow-sm' : 'bg-white border text-slate-700 hover:bg-slate-50'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="relative w-64">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full p-2 pl-8 border rounded-lg text-xs"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                <th className="p-3.5">User</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Contact / Store</th>
                <th className="p-3.5 text-center">Seller Status</th>
                <th className="p-3.5 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map(u => {
                const userId = u._id || u.id;
                return (
                  <tr key={userId} className="hover:bg-slate-50">
                    <td className="p-3.5 flex items-center space-x-3">
                      <img src={u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name}`} alt={u.name} className="w-9 h-9 rounded-full border" />
                      <div>
                        <span className="font-bold text-slate-900 block">{u.name}</span>
                        <span className="text-[11px] text-slate-500">{u.email}</span>
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                        u.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                        u.role === 'seller' ? 'bg-indigo-100 text-indigo-800' :
                        u.role === 'delivery' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-800'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-600 font-medium">
                      {u.role === 'seller' ? (
                        <div>
                          <p className="font-bold text-slate-900">{u.sellerProfile?.storeName || 'Merchant Store'}</p>
                          <span className="text-[10px] text-slate-400 font-mono">GSTIN: {u.sellerProfile?.gstin || 'N/A'}</span>
                        </div>
                      ) : (
                        <span>{u.phone || 'N/A'}</span>
                      )}
                    </td>
                    <td className="p-3.5 text-center">
                      {u.role === 'seller' ? (
                        <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                          u.sellerProfile?.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                          u.sellerProfile?.status === 'suspended' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {u.sellerProfile?.status || 'approved'}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="p-3.5 text-right space-x-1.5">
                      {u.role === 'seller' && (
                        <>
                          <button
                            onClick={() => handleUpdateSeller(userId, 'approved')}
                            className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[10px]"
                            title="Activate Seller"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUpdateSeller(userId, 'suspended')}
                            className="px-2 py-1 rounded bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-[10px]"
                            title="Suspend Seller"
                          >
                            Suspend
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
