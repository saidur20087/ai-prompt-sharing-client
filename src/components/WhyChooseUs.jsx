"use client";
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Users, Award, Code, CheckCircle2 } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Zap className="text-amber-500" size={24} />,
      title: "Production Ready",
      description: "All prompts are pre-tested and optimized, allowing you to copy and deploy them directly into your production workflow."
    },
    {
      icon: <ShieldCheck className="text-emerald-500" size={24} />,
      title: "Verified Engineers",
      description: "High-quality guidelines created and verified by top-tier AI prompt engineers and industry experts."
    },
    {
      icon: <Award className="text-indigo-500" size={24} />,
      title: "Multi-Model Support",
      description: "A comprehensive collection of prompts for all popular AI tools, including ChatGPT, Midjourney, Claude, and Stable Diffusion."
    },
    {
      icon: <Users className="text-pink-500" size={24} />,
      title: "Active Community",
      description: "Join a vast ecosystem of thousands of creators where new, upgraded prompts are shared daily."
    }
  ];

  return (
    <section className="bg-gray-50/50 dark:bg-[#0d1321] py-20 border-t border-b border-gray-100 dark:border-gray-800/50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Why Choose PromptCraft
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
            Designed for Creators, Powered by <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Next-Gen AI</span>
          </p>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-4 font-medium max-w-lg mx-auto">
            Our hub is designed to help you accelerate your AI workflow and achieve precision in every task you undertake.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white dark:bg-[#131926] border border-gray-200/80 dark:border-gray-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md dark:hover:border-gray-700/60 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Background Glow Effect */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 dark:bg-indigo-500/[0.02] blur-xl rounded-full pointer-events-none" />
              
              {/* Icon Box */}
              <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-[#0b0f19] border border-gray-100 dark:border-gray-800/60 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-indigo-500/30 transition-all duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2 flex items-center gap-1.5">
                {feature.title} <CheckCircle2 size={12} className="text-indigo-500/40 dark:text-indigo-400/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}