'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { authClient } from "@/lib/auth-client";
import { PlusCircle, Loader2, Sparkles, HelpCircle, ArrowLeft } from 'lucide-react';

export default function AddPromptPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [promptText, setPromptText] = useState('');
  const [category, setCategory] = useState('');
  const [aiTool, setAiTool] = useState('');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [loading, setLoading] = useState(false);

  const categories = ['Writing', 'Design', 'Coding', 'Marketing', 'Photography', 'Copywriting'];
  const aiTools = ['ChatGPT', 'Midjourney', 'Claude', 'Gemini'];

  
  useEffect(() => {
    if (!isPending && !session) {
      toast.error("Please login to access the creator portal!");
      router.push('/auth/login?redirect=/dashboard/add-prompt');
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0b0f19]">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  
  const handleSubmit = async (e) => {
    e.preventDefault();

  
    if (!title || !description || !promptText || !category || !aiTool) {
      toast.error('Please fill in all the required fields!');
      return;
    }

    setLoading(true);

    try {
      
      const promptData = {
        title,
        description,
        promptText,
        category,
        aiTool,
        difficulty,
        creator: user?.name || "Anonymous",      
        creatorEmail: user?.email || "no-email",  
      };

      const response = await fetch('http://localhost:5000/api/prompts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(promptData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to publish prompt');
      }
      
      toast.success('Awesome! Your AI prompt has been saved to MongoDB.');
      
      
      router.push('/all-prompts');
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0b0f19] pt-24 pb-16 transition-colors duration-300">
      <Toaster position="top-center" />
      
      <div className="max-w-2xl mx-auto px-6">
        
        {/* Back Button */}
        <button 
          onClick={() => router.back()}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-indigo-500 mb-6 transition-colors"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Dashboard
        </button>

        {/* Form Box Wrapper */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl p-6 sm:p-8 shadow-sm"
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
              <Sparkles className="text-indigo-500" size={24} /> Share Your Masterpiece
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1.5 font-medium">
              Your prompt will be directly saved into MongoDB via Express server.
            </p>
          </div>

          {/* Form starts */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Title Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Prompt Title *</label>
              <input 
                type="text"
                placeholder="e.g., SEO Optimized Blog Post Writer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-gray-50 dark:bg-[#0b0f19] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-indigo-500 dark:focus:border-indigo-500/50 transition-colors"
              />
            </div>

            {/* Short Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Short Description *</label>
              <textarea 
                rows={2}
                placeholder="Briefly explain what this prompt does and how to use it..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-50 dark:bg-[#0b0f19] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-indigo-500 dark:focus:border-indigo-500/50 transition-colors resize-none"
              />
            </div>

            {/* Two Column Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Category *</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-[#0b0f19] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                >
                  <option value="" disabled hidden>Select Category</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Target AI Tool *</label>
                <select 
                  value={aiTool}
                  onChange={(e) => setAiTool(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-[#0b0f19] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-300 outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                >
                  <option value="" disabled hidden>Select AI Tool</option>
                  {aiTools.map(tool => <option key={tool} value={tool}>{tool}</option>)}
                </select>
              </div>

            </div>

            {/* Difficulty Badge Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Target Audience Difficulty</label>
              <div className="grid grid-cols-3 gap-3">
                {['Beginner', 'Intermediate', 'Pro'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      difficulty === level 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                        : 'bg-gray-50 dark:bg-[#0b0f19] border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Prompt Text Input */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">The System Prompt *</label>
                <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1"><HelpCircle size={12} /> Use [BRACKETS] for variables</span>
              </div>
              <textarea 
                rows={5}
                placeholder="Act as a professional code auditor. Review this code block for security risks: [PASTE_CODE]..."
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                className="w-full bg-gray-50 dark:bg-[#0b0f19] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-indigo-500 dark:focus:border-indigo-500/50 transition-colors"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg shadow-indigo-600/10 transition-all active:scale-[0.99] disabled:opacity-50 cursor-pointer mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={16} /> Connecting MongoDB...
                </>
              ) : (
                <>
                  <PlusCircle size={16} /> Save & Push to Market
                </>
              )}
            </button>

          </form>
        </motion.div>
      </div>
    </div>
  );
}