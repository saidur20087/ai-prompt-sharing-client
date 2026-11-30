'use client';

import { useRouter } from 'next/navigation';
import { Shield, Zap, User } from 'lucide-react';

export default function RoleSelectionPage() {
  const router = useRouter();

  // কার্ডের ডেটা স্ট্রাকচার
  const roles = [
    {
      role: "ADMIN",
      title: "ADMIN USER",
      description: "Access to system analytics, user management, prompt moderation, payment histories, and system configurations.",
      icon: <Shield size={24} className="text-purple-500" />
    },
    {
      role: "CREATOR",
      title: "CREATOR USER",
      description: "Access to creator analytics, adding new AI prompts, editing owned listings, and tracking prompt views.",
      icon: <Zap size={24} className="text-amber-500" />
    },
    {
      role: "USER",
      title: "STANDARD USER",
      description: "Access to search prompts, copy prompts to clipboard, save to collections, leave reviews, and purchase premium access.",
      icon: <User size={24} className="text-teal-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#06090e] p-12 text-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {roles.map((item) => (
          <div key={item.role} className="bg-[#0b0f17] border border-gray-800 p-8 rounded-3xl flex flex-col justify-between hover:border-gray-600 transition-all">
            <div>
              <div className="mb-4">{item.icon}</div>
              <h2 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{item.title}</h2>
              <p className="text-sm text-gray-400 mb-6">{item.description}</p>
            </div>

            <button 
              onClick={() => router.push(`/auth/signup?role=${item.role}`)} // রোল পাস করা হচ্ছে
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all active:scale-95"
            >
              Go to Register →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}