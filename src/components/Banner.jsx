'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Sparkles, Terminal } from 'lucide-react';

const Banner = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  
  const trendingTags = ['ChatGPT', 'Midjourney', 'Copywriting', 'Writing', 'Coding', 'Design'];


  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      
      router.push(`/all-prompts?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };


  const handleTagClick = (tag) => {
    setSearchQuery(tag); 
    router.push(`/all-prompts?search=${encodeURIComponent(tag)}`);
  };

  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#0b0f19] pt-20 pb-6 lg:pt-28 lg:pb-24 transition-colors duration-300">
      
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-500/5 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        {/* Badge Animation */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <Sparkles size={14} /> Next-Gen AI Prompt Hub
        </motion.div>

        {/* Heading Animation */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.15]"
        >
          Unlock Creativity with Ultimate{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            AI Prompts
          </span>
        </motion.h1>

        {/* Subtitle Animation */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium"
        >
          Discover, bookmark, and share high-quality prompts for ChatGPT, Midjourney, Claude, and more. Boost your productivity and automate your workflows effortlessly.
        </motion.p>

        
        <motion.form 
          onSubmit={handleSearchSubmit}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 max-w-2xl mx-auto bg-white dark:bg-[#131926] p-2 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-200 dark:border-gray-800/80 flex items-center gap-2"
        >
          <div className="flex items-center gap-2 pl-3 flex-1 text-gray-400 dark:text-gray-500">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search prompts by title, tags, or AI tools..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none outline-none py-2 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
          
          <button 
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold text-sm hover:opacity-95 transition-all shadow-md active:scale-95 flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Terminal size={16} /> Explore
          </button>
        </motion.form>

       
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm"
        >
          <span className="text-gray-400 dark:text-gray-500 font-medium">Trending:</span>
          {trendingTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleTagClick(tag)}
              className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-[#131926]/60 border border-gray-200/60 dark:border-gray-800/40 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all cursor-pointer font-medium text-xs"
            >
              #{tag}
            </button>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default Banner;