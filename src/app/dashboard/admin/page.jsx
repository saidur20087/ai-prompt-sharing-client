'use client';
import { useState, useEffect } from 'react';
import { Check, Trash2, DollarSign, Layers } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0 });
  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    
    fetch('http://localhost:5000/api/admin/revenue')
      .then(res => res.json())
      .then(data => setStats(data));

  
    fetch('http://localhost:5000/api/admin/all-prompts')
      .then(res => res.json())
      .then(data => setPrompts(data));
  }, []);

  const handleApprove = async (id) => {
    const res = await fetch(`http://localhost:5000/api/admin/approve-prompt/${id}`, { method: 'PATCH' });
    if (res.ok) {
      alert("Prompt Approved & Published Live!");
      setPrompts(prompts.map(p => p._id === id ? { ...p, status: 'approved' } : p));
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this prompt?")) {
      const res = await fetch(`http://localhost:5000/api/admin/delete-prompt/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPrompts(prompts.filter(p => p._id !== id));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0b0f19] pt-24 px-8 pb-12">
      <h1 className="text-2xl font-black mb-8 dark:text-white">Admin Control Center</h1>

   
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white dark:bg-[#131926] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Total Revenue</p>
            <h3 className="text-3xl font-black text-emerald-500 mt-1">${stats.totalRevenue.toFixed(2)}</h3>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-500"><DollarSign size={24} /></div>
        </div>
        <div className="bg-white dark:bg-[#131926] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Premium Subscriptions</p>
            <h3 className="text-3xl font-black text-indigo-500 mt-1">{stats.totalOrders} Members</h3>
          </div>
          <div className="p-4 bg-indigo-500/10 rounded-xl text-indigo-500"><Layers size={24} /></div>
        </div>
      </div>

   
      <div className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-[#0d1321] text-xs font-bold text-gray-400 uppercase border-b border-gray-200 dark:border-gray-800">
              <th className="p-4">Prompt Title</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 text-sm font-medium dark:text-gray-200">
            {prompts.map(p => (
              <tr key={p._id}>
                <td className="p-4 flex items-center gap-2">
                  <span className="font-bold">{p.title}</span>

          
                  {(p.isPremium || p.userRole === "pro") && (
                    <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide">
                      PRO
                    </span>
                  )}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${p.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {p.status || 'pending'}
                  </span>
                </td>
                <td className="p-4 flex items-center justify-center gap-2">
                  {p.status !== 'approved' && (
                    <button onClick={() => handleApprove(p._id)} className="p-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition cursor-pointer"><Check size={14} /></button>
                  )}
                  <button onClick={() => handleDelete(p._id)} className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition cursor-pointer"><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}