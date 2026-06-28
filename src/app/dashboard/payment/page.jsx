'use client';

import { useState } from 'react';
import { authClient } from "@/lib/auth-client";
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import { CheckCircle2, Sparkles, Loader2, ShieldCheck, Zap, Crown } from 'lucide-react';

export default function PricingProcessingPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [loading, setLoading] = useState(false);
  const [activePlan, setActivePlan] = useState('monthly'); // Default select monthly

  const handleUpgrade = async () => {
    if (activePlan === 'free') {
      toast.success("You are already on the Free Blueprint tier!");
      router.push('/all-prompts');
      return;
    }

    if (!user?.email) {
      toast.error("Please login first to upgrade your account!");
      return;
    }

    try {
      setLoading(true);
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      
      // ডাইনামিক অ্যামাউন্ট ও ট্র্যাকিং টাইপ সেট করা
      const planAmount = activePlan === 'monthly' ? 5.00 : 99.99;
      
      toast.loading(`Connecting to Secure Stripe Gateway...`, { id: "stripe-gate" });

      const response = await fetch(`${backendUrl}/api/payment/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          userId: user.id || user._id,
          planType: activePlan,
          amount: planAmount
        }),
      });

      const data = await response.json();

      if (response.ok && data.url) {
        toast.success("Redirecting to payment node...", { id: "stripe-gate" });
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "Failed to initiate secure checkout gateway.");
      }
    } catch (error) {
      console.error("Stripe gateway error:", error);
      toast.error(error.message || "Stripe Payment Gateway is offline.", { id: "stripe-gate" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06090e] pt-24 pb-16 px-6 text-gray-200 flex flex-col items-center justify-center">
      <Toaster position="top-center" />
      
      <div className="text-center mb-12 max-w-xl mx-auto">
        <div className="inline-flex p-3 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-2xl mb-4">
          <Sparkles size={22} />
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wider">Select Subscription Matrix</h1>
        <p className="text-xs text-gray-400 mt-2 font-medium">
          Choose your authorization level to unlock advanced systemic generative prompt blocks.
        </p>
      </div>

      {/* 📑 ৩টি প্রাইসিং কার্ড গ্রিড */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full mx-auto mb-10">
        
        {/* প্ল্যান ১: Free */}
        <div 
          onClick={() => setActivePlan('free')}
          className={`border rounded-3xl p-6 flex flex-col justify-between cursor-pointer transition-all ${
            activePlan === 'free' 
              ? 'bg-[#0f1422] border-indigo-500 shadow-xl shadow-indigo-500/5 scale-102' 
              : 'bg-[#0b0f17] border-gray-900 opacity-70 hover:opacity-100'
          }`}
        >
          <div>
            <span className="text-[9px] bg-gray-800 text-gray-300 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Basic Tier</span>
            <h3 className="text-base font-black text-white mt-3">Free Explorer</h3>
            <div className="my-4 flex items-baseline gap-0.5">
              <span className="text-3xl font-black text-white">$0.00</span>
              <span className="text-[10px] text-gray-500">/ forever</span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed mb-6 border-b border-gray-900 pb-4">Standard entry level clearance for prompt lookup.</p>
            
            <div className="space-y-3 text-[11px]">
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-500" /> Access to basic public prompts</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-500" /> Maximum 3 prompt entries</div>
            </div>
          </div>
        </div>

        {/* প্ল্যান ২: Monthly (Popular) */}
        <div 
          onClick={() => setActivePlan('monthly')}
          className={`border rounded-3xl p-6 flex flex-col justify-between cursor-pointer relative transition-all ${
            activePlan === 'monthly' 
              ? 'bg-[#121626] border-amber-500 shadow-xl shadow-amber-500/5 scale-102' 
              : 'bg-[#0b0f17] border-gray-900 opacity-70 hover:opacity-100'
          }`}
        >
          <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Most Popular</div>
          <div>
            <span className="text-[9px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Creator Pass</span>
            <h3 className="text-base font-black text-white mt-3">Monthly PRO</h3>
            <div className="my-4 flex items-baseline gap-0.5">
              <span className="text-3xl font-black text-white">$5.00</span>
              <span className="text-[10px] text-gray-500">/ month</span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed mb-6 border-b border-gray-900 pb-4">Full system integration with flexible monthly cycle.</p>
            
            <div className="space-y-3 text-[11px]">
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-amber-500" /> Unlock all <b>Premium/Private</b> nodes</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-amber-500" /> Bypass submission entry limits</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-amber-500" /> PRO Identity Badge on Profile</div>
            </div>
          </div>
        </div>

        {/* প্ল্যান ৩: Yearly (Best Value) */}
        <div 
          onClick={() => setActivePlan('yearly')}
          className={`border rounded-3xl p-6 flex flex-col justify-between cursor-pointer transition-all ${
            activePlan === 'yearly' 
              ? 'bg-[#141226] border-emerald-500 shadow-xl shadow-emerald-500/5 scale-102' 
              : 'bg-[#0b0f17] border-gray-900 opacity-70 hover:opacity-100'
          }`}
        >
          <div>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Enterprise Clearance</span>
            <h3 className="text-base font-black text-white mt-3">Yearly Passport</h3>
            <div className="my-4 flex items-baseline gap-0.5">
              <span className="text-3xl font-black text-white">$99.99</span>
              <span className="text-[10px] text-gray-500">/ year</span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed mb-6 border-b border-gray-900 pb-4">Long-term dedicated server deployment with maximum discount.</p>
            
            <div className="space-y-3 text-[11px]">
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Every Monthly PRO feature included</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Save more than 15% annually</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Dedicated fast response support</div>
            </div>
          </div>
        </div>

      </div>

      {/* ⚡ অ্যাকশন কল টু বাটন */}
      <div className="max-w-md w-full mx-auto text-center">
        <button
          onClick={handleUpgrade}
          disabled={loading}
          className="w-full py-3.5 bg-white text-black hover:bg-indigo-500 hover:text-white font-black text-xs uppercase tracking-widest rounded-2xl transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={14} /> Encrypting Secure Node...
            </>
          ) : activePlan === 'free' ? (
            "Stay on Free Tier"
          ) : (
            <>
              <ShieldCheck size={14} /> Checkout Selected Plan
            </>
          )}
        </button>
        <p className="text-[10px] text-gray-600 mt-4 font-mono">Secured by Stripe Terminal. Encrypted SSL Handshake.</p>
      </div>

    </div>
  );
}