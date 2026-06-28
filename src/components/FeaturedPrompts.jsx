'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { authClient } from "@/lib/auth-client";
import { Eye, Copy, ArrowRight, Sparkles, Loader2 } from 'lucide-react';

const FeaturedPrompts = () => {
  const router = useRouter();
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = authClient.useSession();
  const user = session?.user;

  
  useEffect(() => {
    const fetchFeaturedPrompts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/prompts');
        if (response.ok) {
          const data = await response.json();
          setPrompts(data);
        }
      } catch (error) {
        console.error("Error fetching featured prompts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedPrompts();
  }, []);

  
  const displayPrompts = prompts.slice(0, 6);

  const handleViewDetails = (id) => {
    if (!user) {
      router.push(`/auth/login?redirect=/all-prompts/${id}`);
    } else {
      router.push(`/all-prompts/${id}`);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0f1422] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/40 text-purple-600 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={12} /> Hot & Trending
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Featured AI Prompts
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl text-sm font-medium">
            Explore the most viewed and copied expert-crafted prompts to boost your daily AI generation workflow.
          </p>
        </div>

       
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-2">
            <Loader2 className="animate-spin text-indigo-500" size={32} />
            <p className="text-xs text-gray-400">Loading premium blueprints...</p>
          </div>
        ) : displayPrompts.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
            <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">No featured prompts found in the database.</p>
          </div>
        ) : (
          /* Prompts Responsive Grid Container */
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayPrompts.map((prompt) => (
              <motion.div 
                key={prompt._id} 
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl p-6 shadow-sm hover:shadow-xl dark:hover:shadow-none hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Badge Row */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-gray-100 dark:bg-[#1c2538] text-gray-600 dark:text-gray-300">
                      {prompt.aiTool || 'ChatGPT'}
                    </span>
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      prompt.difficulty === 'Pro' ? 'bg-red-50 dark:bg-red-950/30 text-red-600' :
                      prompt.difficulty === 'Intermediate' ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600' :
                      'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600'
                    }`}>
                      {prompt.difficulty || 'Beginner'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 mb-2 hover:text-indigo-500 transition-colors">
                    {prompt.title}
                  </h3>
                  
                  {/* Description / Meta Metadata */}
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-6 font-medium line-clamp-2 leading-relaxed">
                    {prompt.description || `Explore this exclusive configuration tailored for ${prompt.aiTool || 'AI tools'}.`}
                  </p>
                  
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-6 font-medium">
                    By <span className="text-gray-600 dark:text-gray-300 font-semibold">{prompt.creator || 'Anonymous'}</span> in <span className="text-indigo-500">{prompt.category || 'General'}</span>
                  </p>
                </div>

                {/* Action Footer Row */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800/60">
                  <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500 text-xs font-medium">
                    <Copy size={14} />
                    <span>{(prompt.copyCount || 0).toLocaleString()} copies</span>
                  </div>

                  <button
                    onClick={() => handleViewDetails(prompt._id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-gray-100 dark:bg-[#1c2538] hover:bg-indigo-600 dark:hover:bg-indigo-600 text-gray-800 dark:text-gray-200 hover:text-white dark:hover:text-white transition-all active:scale-95 cursor-pointer"
                  >
                    View Details <Eye size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* View All Prompts Bottom Call-to-Action */}
        <div className="flex justify-center mt-12">
          <button 
            onClick={() => router.push('/all-prompts')}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-800 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#131926] transition-all"
          >
            Explore All Market Prompts 
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedPrompts;