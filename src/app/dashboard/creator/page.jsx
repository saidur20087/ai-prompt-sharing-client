'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { authClient } from "@/lib/auth-client";
import { PlusCircle, BarChart3, Copy, FolderHeart, Loader2, Eye, ExternalLink } from 'lucide-react';

export default function CompanyDashboard() {
  const { data: session, isPending } = authClient.useSession();
  const userEmail = session?.user?.email;

  // States
  const [myPrompts, setMyPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const fetchMyPrompts = async () => {
      if (!userEmail) return;
      try {
        const response = await fetch('http://localhost:5000/api/prompts');
        if (response.ok) {
          const allData = await response.json();
          
          const filteredData = allData.filter(prompt => prompt.creatorEmail === userEmail);
          setMyPrompts(filteredData);
        }
      } catch (error) {
        console.error("Error loading company prompts:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!isPending) {
      fetchMyPrompts();
    }
  }, [userEmail, isPending]);

 
  const totalCopies = myPrompts.reduce((sum, prompt) => sum + (prompt.copyCount || 0), 0);

  if (isPending || loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Upper Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Creator Studio
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">
            Manage your AI prompt engineering products and track marketplace usage.
          </p>
        </div>
        
        <Link 
          href="/dashboard/company/add-prompt"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/10 transition-all self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle size={14} /> Share New Prompt
        </Link>
      </div>

      {/* Analytics Mini Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Stat 1 */}
        <div className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500">
            <BarChart3 size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Published</p>
            <p className="text-xl font-black text-gray-900 dark:text-white mt-0.5">{myPrompts.length} Prompts</p>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500">
            <Copy size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Reach / Copies</p>
            <p className="text-xl font-black text-gray-900 dark:text-white mt-0.5">{totalCopies.toLocaleString()} Times</p>
          </div>
        </div>

      </div>

      {/* Prompts Management Data Table Section */}
      <div className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800/60">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">My Submissions</h3>
        </div>

        {myPrompts.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <FolderHeart className="mx-auto mb-3 text-gray-300 dark:text-gray-700" size={32} />
            <p className="text-xs font-medium">You haven&apos;t published any prompts yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-[#0b0f19] border-b border-gray-100 dark:border-gray-800/60 text-[10px] font-bold uppercase text-gray-400 tracking-wider">
                  <th className="p-4 pl-6">Prompt Title</th>
                  <th className="p-4">AI Tool</th>
                  <th className="p-4">Category</th>
                  <th className="p-4 text-center">Copies</th>
                  <th className="p-4 pr-6 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800/40 text-xs text-gray-700 dark:text-gray-300">
                {myPrompts.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/50 dark:hover:bg-[#0c121f] transition-colors">
                    <td className="p-4 pl-6 font-semibold text-gray-900 dark:text-white max-w-[200px] truncate">
                      {item.title}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-[#1c2538] text-[10px] font-bold text-gray-500 dark:text-gray-400">
                        {item.aiTool}
                      </span>
                    </td>
                    <td className="p-4 text-gray-500 dark:text-gray-400 font-medium">{item.category}</td>
                    <td className="p-4 text-center font-bold text-indigo-500">{item.copyCount || 0}</td>
                    <td className="p-4 pr-6 text-right">
                      <Link 
                        href={`/all-prompts/${item._id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-indigo-500 transition-colors cursor-pointer"
                      >
                        View <ExternalLink size={12} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}