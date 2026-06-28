'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { authClient } from "@/lib/auth-client";
import toast, { Toaster } from 'react-hot-toast';
import { Cpu, Tag, Copy, Eye, Loader2, Search, Sparkles } from 'lucide-react';

export default function AllPromptsPage() {
  const [prompts, setPrompts] = useState([]);
  const [filteredPrompts, setFilteredPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // সেশন থেকে ইউজার এবং লোডিং স্টেট নেয়া
  const { data: sessionData, isPending } = authClient.useSession();
  const user = sessionData?.user;

  // এখানে ইউজার রোল চেক করা হচ্ছে (আপনার ডাটাবেজের 'pro' এর সাথে মিল রেখে)
  const isPremiumUser = user?.role === 'pro' || user?.role === 'Admin';

  useEffect(() => {
    const fetchAllPrompts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/admin/all-prompts');
        if (response.ok) {
          const data = await response.json();
          setPrompts(data);
          setFilteredPrompts(data);
        }
      } catch (error) {
        console.error("Error loading prompts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllPrompts();
  }, []);

  useEffect(() => {
    const filtered = prompts.filter(p =>
      p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredPrompts(filtered);
  }, [searchQuery, prompts]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0b0f19] pt-28 pb-20">
      <Toaster position="top-center" />
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-gray-800/60 pb-6">
          <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
            <Sparkles className="text-indigo-500" size={22} /> AI Prompt Marketplace
          </h1>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:max-w-xs px-4 py-2 text-xs bg-gray-50 dark:bg-[#131926] border border-gray-800 rounded-xl focus:outline-none"
          />
        </div>

        {/* Content */}
        {loading || isPending ? (
          <div className="flex justify-center py-24"><Loader2 className="animate-spin text-indigo-500" size={32} /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrompts.map((item) => {
              // কন্ডিশনাল লজিক: যদি difficulty 'Pro' হয় এবং ইউজার প্রিমিয়াম না হয়, তবেই লক হবে
              const shouldLock = item.difficulty === "Pro" && !isPremiumUser;

              return (
                <motion.div
                  key={item._id}
                  className="bg-white dark:bg-[#131926] border border-gray-800 rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-2 mb-3">
                      <span className="text-[10px] font-black uppercase text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded">{item.aiTool}</span>
                      <span className="text-[10px] font-bold text-gray-400 bg-[#1c2538] px-2 py-0.5 rounded">{item.category}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2 mb-5">{item.description}</p>
                  </div>

                  <div className="pt-3.5 border-t border-gray-800 mt-2 flex justify-between items-center">
                    <span className="text-[10px] text-gray-500"><Copy size={12} className="inline" /> {item.copyCount || 0} Uses</span>
                    
                    <Link
                      href={shouldLock ? "/dashboard/payment" : `/all-prompts/${item._id}`}
                      onClick={(e) => {
                        if (shouldLock) {
                          toast.error("Upgrade to PRO to unlock this blueprint!");
                        }
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        shouldLock 
                          ? "bg-amber-600 text-white hover:bg-amber-700" 
                          : "bg-indigo-600 text-white hover:bg-indigo-700"
                      }`}
                    >
                      {shouldLock ? "Unlock PRO Blueprint" : "View Details"}
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}