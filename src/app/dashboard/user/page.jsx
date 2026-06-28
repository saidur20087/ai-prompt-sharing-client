'use client';

import { useState, useEffect } from 'react';
import { authClient } from "@/lib/auth-client";
import { motion } from 'framer-motion';
import { User, Mail, Shield, Bookmark, Clock, Sparkles, Loader2 } from 'lucide-react';

export default function UserDashboard() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // মক ডেটা (পরবর্তীতে বুকমার্ক ডাটাবেজ এপিআই বানালে তার সাথে কানেক্ট করা যাবে)
  const [savedPrompts, setSavedPrompts] = useState([
    { id: '1', title: 'Midjourney Photorealistic Portrait Prompt', tool: 'Midjourney', category: 'Photography' },
    { id: '2', title: 'React Node.js Fullstack Boilerplate Generator', tool: 'ChatGPT', category: 'Coding' }
  ]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Header Profile Section */}
      <div className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-600/10 overflow-hidden">
          {user?.image ? (
            <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            user?.name?.charAt(0).toUpperCase() || 'U'
          )}
        </div>
        
        <div className="text-center sm:text-left flex-1">
          <h1 className="text-xl font-black text-gray-900 dark:text-white tracking-tight flex items-center justify-center sm:justify-start gap-2">
            Welcome back, {user?.name || 'Explorer'}! <Sparkles className="text-amber-500 fill-amber-500" size={16} />
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mt-1">
            Member Account • Track your saved assets and prompt engineering logs.
          </p>
        </div>
      </div>

      {/* Account Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Stats Box */}
        <div className="md:col-span-1 bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Account Information</h3>
          
          <div className="space-y-3 text-xs font-medium text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gray-50 dark:bg-[#0b0f19] border border-gray-100 dark:border-gray-800/50">
              <Mail size={14} className="text-gray-400" />
              <span className="truncate">{user?.email || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gray-50 dark:bg-[#0b0f19] border border-gray-100 dark:border-gray-800/50">
              <Shield size={14} className="text-gray-400" />
              <span className="capitalize">{user?.role || 'User'} Member</span>
            </div>
          </div>
        </div>

        {/* User Saved Prompts Box */}
        <div className="md:col-span-2 bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-800/60 flex items-center gap-2">
            <Bookmark size={16} className="text-indigo-500 fill-indigo-500" />
            <h3 className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">My Bookmarks ({savedPrompts.length})</h3>
          </div>

          <div className="divide-y divide-gray-100 dark:divide-gray-800/40">
            {savedPrompts.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-[#0c121f] transition-colors text-xs">
                <div className="pr-4 truncate">
                  <p className="font-bold text-gray-900 dark:text-white truncate">{item.title}</p>
                  <p className="text-[10px] text-gray-400 mt-1 font-semibold">{item.category} • <span className="text-indigo-500">{item.tool}</span></p>
                </div>
                <button className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-[#0b0f19] font-bold text-gray-500 dark:text-gray-400 hover:text-indigo-500 transition-colors cursor-pointer">
                  Open
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}