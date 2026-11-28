"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleCheck, Crown, ShieldCheck, Lock, Infinity as InfinityIcon, BadgeCheck } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";
import { safePath } from "@/lib/utils";
import { Spinner } from "@/components/ui/kit";

const benefits = [
  [Lock, "Unlock every premium / private prompt"],
  [InfinityIcon, "Add unlimited prompts (no 3 prompt limit)"],
  [BadgeCheck, "Rate and review premium prompts"],
  [Crown, "Premium badge on your profile"],
];

function Plan() {
  const returnTo = safePath(useSearchParams().get("returnTo"), "/dashboard");
  const { user, isPremium } = useAuth();
  const [busy, setBusy] = useState(false);

  const pay = async () => {
    setBusy(true);
    try {
      const { url } = await api("/payments/checkout", { method: "POST", auth: true, body: { returnTo } });
      window.location.href = url; // Stripe hosted checkout
    } catch (err) {
      notify.error(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.25rem)] max-w-4xl flex-col items-center justify-center px-4 py-12">
      <div className="mb-10 text-center">
        <span className="mb-4 inline-flex rounded-2xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-400"><Crown size={26} /></span>
        <h1 className="text-3xl font-black tracking-tight">Upgrade to <span className="text-brand-gradient">Premium</span></h1>
        <p className="mt-2 text-sm text-muted">One payment. No subscription. Yours forever.</p>
      </div>

      <div className="card w-full max-w-md overflow-hidden shadow-xl">
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-center text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-white/80">Premium Lifetime</p>
          <p className="mt-2 text-5xl font-black">$5<span className="text-base font-semibold text-white/80"> one-time</span></p>
        </div>
        <div className="p-8">
          <ul className="space-y-4">
            {benefits.map(([Icon, text]) => (
              <li key={text} className="flex items-start gap-3 text-sm">
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          {isPremium ? (
            <div className="mt-8 space-y-3 text-center">
              <p className="rounded-xl bg-emerald-500/10 p-3 text-sm font-bold text-emerald-700 dark:text-emerald-400">You already have Premium. Enjoy!</p>
              <Link href={returnTo} className="btn-primary w-full">Continue</Link>
            </div>
          ) : (
            <>
              <button onClick={pay} disabled={busy} className="btn-primary mt-8 w-full py-3.5">
                {busy ? <><Spinner size={16} className="text-white" /> Connecting to Stripe...</> : <><ShieldCheck size={16} /> Pay $5 with Stripe</>}
              </button>
              <p className="mt-3 text-center text-xs text-muted">Paying as {user?.email}. Secured by Stripe, we never see your card.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PaymentClient() {
  return (
    <RequireAuth>
      <Plan />
    </RequireAuth>
  );
}
