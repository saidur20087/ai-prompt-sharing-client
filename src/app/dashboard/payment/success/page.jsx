'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authClient } from "@/lib/auth-client";
import { CheckCircle2, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [syncing, setSyncing] = useState(true);

  useEffect(() => {
    const triggerMembershipUpgrade = async () => {
      if (!user?.email) return;

      try {
        
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
        
        
        const targetUrl = `${baseUrl.replace(/\/$/, '')}/api/payment/update-membership`;
        
        console.log("Attempting sync request to:", targetUrl);

        const response = await fetch(targetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: user.email, planType: 'monthly' }),
        });

        const responseData = await response.json();

        if (response.ok && responseData.success) {
         
          await authClient.refresh();
          toast.success("Identity profile updated to PRO Creator!");
        } else {
          throw new Error(responseData.error || "Server rejected authorization token.");
        }
      } catch (err) {
        console.error("Upgrade sync error details:", err);
        toast.error("Network Link Failed. Token sync is offline.");
      } finally {
        setSyncing(false);
      }
    };

    if (user) {
      triggerMembershipUpgrade();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-[#06090e] flex items-center justify-center p-6 text-gray-200">
      <Toaster position="top-center" />
      <div className="max-w-md w-full bg-[#0b0f17] border border-emerald-500/30 rounded-3xl p-8 text-center shadow-2xl">
        
        <div className="inline-flex p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-2xl mb-4">
          <CheckCircle2 size={32} />
        </div>

        <h1 className="text-xl font-black text-white uppercase tracking-wider">Payment Authorized!</h1>
        
        {syncing ? (
          <div className="flex items-center justify-center gap-2 text-xs text-amber-400 font-mono my-6 bg-[#121824] p-4 rounded-xl border border-gray-800">
            <Loader2 className="animate-spin" size={14} /> Synchronizing Premium Security Token...
          </div>
        ) : (
          <div className="bg-[#121824] border border-gray-800 rounded-2xl p-5 my-6 text-left">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold mb-1">
              <Sparkles size={14} /> Identity Node Activated
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Your profile is now verified. All premium prompt blocks and configurations are fully unlocked.
            </p>
          </div>
        )}

        <Link href="/dashboard/user">
          <button 
            disabled={syncing}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-black text-xs uppercase tracking-widest rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Enter Dashboard <ArrowRight size={14} />
          </button>
        </Link>
      </div>
    </div>
  );
}