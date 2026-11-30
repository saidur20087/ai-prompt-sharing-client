'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; 
import { motion } from 'framer-motion';
import { authClient } from "@/lib/auth-client";
import toast, { Toaster } from 'react-hot-toast'; 
import { Cpu, Tag, Copy, Eye, Loader2, Sparkles, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [featuredPrompts, setFeaturedPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const router = useRouter(); 
  const { data: sessionData, isPending } = authClient.useSession();
  const user = sessionData?.user;

  // ইউজার প্রো বা এডমিন কি না তা চেক করার লজিক
  const isPremiumUser = user?.role === 'pro' || user?.role === 'Admin';

  useEffect(() => {
    const fetchFeaturedPrompts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/prompts');
        if (response.ok) {
          const data = await response.json();
          setFeaturedPrompts(data.slice(0, 6));
        }
      } catch (error) {
        console.error("Error loading featured prompts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedPrompts();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0b0f19] pb-20 transition-colors duration-300">
      <Toaster position="top-center" /> 

      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase mt-8">
            AI Blueprints
          </h1>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium leading-relaxed">
            Discover production-ready prompts engineered to extract premium computational data from advanced LLM cores.
          </p>
        </div>

        {loading || isPending ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="animate-spin text-indigo-500" size={32} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPrompts.map((item, index) => {
              const isProPrompt = item.difficulty === "Pro";
              const shouldLock = isProPrompt && !isPremiumUser;

              return (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md dark:hover:border-gray-700/80 transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        <Cpu size={10} /> {item.aiTool || 'ChatGPT'}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gray-50 dark:bg-[#1c2538] border border-gray-100 dark:border-gray-800/60 text-[10px] font-bold text-gray-500 dark:text-gray-400">
                        <Tag size={10} /> {item.category || 'General'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 tracking-tight line-clamp-1 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                        {item.title}
                      </h3>
                      {isProPrompt && (
                        <span className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-black uppercase tracking-wide shadow-sm border border-amber-400/20">
                          ⭐ PRO
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-medium mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3.5 border-t border-gray-100 dark:border-gray-800/60 mt-2 text-[10px] font-bold text-gray-400 dark:text-gray-500">
                    <span className="flex items-center gap-1"><Copy size={12} /> {item.copyCount || 0} Uses</span>
                    
                    <Link 
                      href={shouldLock ? "/dashboard/payment" : `/all-prompts/${item._id}`}
                      onClick={(e) => {
                        if (shouldLock) {
                          toast.loading("Redirecting to Premium Hub...", { id: "home-sync" });
                          setTimeout(() => toast.dismiss("home-sync"), 1000);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-[#0b0f19] border border-gray-200 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all font-bold cursor-pointer text-xs"
                    >
                      <Eye size={12} /> {shouldLock ? "Unlock PRO Blueprint" : "View Details"}
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
        
        <div className="text-center mt-12">
          <Link href="/all-prompts">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider rounded-xl transition shadow-md shadow-indigo-500/10 cursor-pointer">
              Explore Marketplace <ArrowRight size={14} />
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}