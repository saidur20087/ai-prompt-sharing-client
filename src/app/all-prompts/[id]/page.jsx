'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from "@/lib/auth-client";
import toast, { Toaster } from 'react-hot-toast';
import { Cpu, Tag, ArrowLeft, ShieldAlert, Terminal } from 'lucide-react';

export default function PromptDetailsPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const router = useRouter();
  
  const [prompt, setPrompt] = useState(null);
  const [loading, setLoading] = useState(true);

  const { data: sessionData } = authClient.useSession();
  const user = sessionData?.user;
  const isPremiumUser = user?.role === 'Creator' || user?.role === 'Admin';

  useEffect(() => {
    const fetchSinglePrompt = async () => {
      if (!params?.id || params.id === 'undefined') return;

      try {
        setLoading(true);
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
        
        const response = await fetch(`${backendUrl}/api/prompts/${params.id}`);
        if (!response.ok) throw new Error("Prompt error");

        const data = await response.json();

        // 🔒 সিকিউরিটি গার্ড: যদি প্রম্পটটি PRO হয় কিন্তু কারেন্ট ইউজার প্রিমিয়াম না হয়
        if (data.difficulty === "Pro" && !isPremiumUser) {
          toast.error("🔒 Access Denied: This is a premium node blueprint!");
          router.push('/dashboard/payment');
          return;
        }

        setPrompt(data);
      } catch (error) {
        console.error("Error loading prompt details:", error);
        toast.error("Failed to load prompt specification.");
      } finally {
        setLoading(false);
      }
    };

    fetchSinglePrompt();
  }, [params?.id, isPremiumUser]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0b0f19] flex items-center justify-center text-gray-500 font-mono text-xs">
        Decrypting Premium Data Node Matrix...
      </div>
    );
  }

  if (!prompt) return null;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0b0f19] pt-28 pb-20 transition-colors duration-300">
      <Toaster position="top-center" />
      <div className="max-w-3xl mx-auto px-6">
        <button onClick={() => router.back()} className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-indigo-500 cursor-pointer">
          <ArrowLeft size={14} /> Back to Marketplace
        </button>

        <div className="bg-gray-50 dark:bg-[#131926] border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-[10px] text-indigo-500 font-black rounded uppercase">
              <Cpu size={12} className="inline mr-1" /> {prompt.aiTool}
            </span>
            <span className="px-2 py-0.5 bg-gray-100 dark:bg-[#1c2538] text-[10px] text-gray-500 font-bold rounded">
              <Tag size={12} className="inline mr-1" /> {prompt.category}
            </span>
          </div>

          <h1 className="text-xl font-black text-gray-900 dark:text-white mb-2">{prompt.title}</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-8 leading-relaxed font-medium">{prompt.description}</p>

          {/* 📄 প্রম্পট টেক্সট এরিয়া: যা শুধু অথোরাইজড প্রো ইউজাররাই দেখতে পাবে */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Terminal size={12} /> Prompt Text Payload
              </label>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(prompt.content || prompt.prompt || "");
                  toast.success("Copied to clipboard!");
                }}
                className="text-[10px] bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 border border-indigo-200 dark:border-indigo-900/40 px-2 py-1 rounded-lg font-bold cursor-pointer"
              >
                Copy Content
              </button>
            </div>

            <pre className="p-5 bg-gray-900 border border-gray-950 rounded-2xl font-mono text-xs text-emerald-400 overflow-x-auto whitespace-pre-wrap select-all leading-relaxed">
              {String(prompt.content || prompt.prompt || "No prompt payload sequence defined.")
                .replace(/<script>/gi, "&lt;script&gt;")
                .replace(/<\/script>/gi, "&lt;/script&gt;")}
            </pre>
          </div>

        </div>
      </div>
    </div>
  );
}