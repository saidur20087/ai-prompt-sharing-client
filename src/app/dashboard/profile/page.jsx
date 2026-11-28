"use client";

import Link from "next/link";
import { Mail, ShieldCheck, FileText, Crown } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Avatar, PageHeader } from "@/components/ui/kit";
import { formatDate } from "@/lib/utils";

export default function ProfilePage() {
  const { user, role, isPremium } = useAuth();

  const rows = [
    [Mail, "Email", user.email],
    [ShieldCheck, "Account role", <span key="r" className="badge bg-indigo-500/10 capitalize text-indigo-700 dark:text-indigo-300">{role}</span>],
    [FileText, "Total prompts", user.totalPrompts ?? 0],
    [Crown, "Subscription", isPremium
      ? <span key="s" className="badge bg-gradient-to-r from-amber-500 to-orange-500 text-black"><Crown size={11} /> Premium</span>
      : <span key="s" className="badge bg-surface-2 text-muted">Free</span>],
  ];

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="My profile" />
      <div className="card overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600" />
        <div className="px-6 pb-8">
          <div className="-mt-12 mb-6 flex items-end gap-4">
            <Avatar src={user.image} name={user.name} size={96} className="border-4 border-surface" />
            <div className="pb-2">
              <h2 className="text-xl font-black tracking-tight">{user.name}</h2>
              {user.createdAt && <p className="text-xs text-muted">Member since {formatDate(user.createdAt)}</p>}
            </div>
          </div>

          <dl className="divide-y divide-line rounded-xl border border-line">
            {rows.map(([Icon, label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
                <dt className="flex items-center gap-2 text-muted"><Icon size={16} /> {label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          {!isPremium && (
            <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-5 text-center">
              <p className="text-sm font-semibold">Unlock premium prompts and unlimited uploads for a one-time $5.</p>
              <Link href="/payment?returnTo=/dashboard/profile" className="btn-primary mt-4"><Crown size={16} /> Upgrade to Premium</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
