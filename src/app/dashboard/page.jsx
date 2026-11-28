"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Copy, Bookmark, MessageSquare, CirclePlus, Crown } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { PageHeader, StatCard, PageLoader, ErrorBox, Skeleton } from "@/components/ui/kit";
import { ChartCard, BarChartBox, LineChartBox } from "@/components/dashboard/charts";

function CreatorHome() {
  const { data, loading, error, reload } = useAsync(() => api("/stats/creator", { auth: true }), []);
  return (
    <div>
      <PageHeader title="Creator dashboard" subtitle="How your prompts are performing." action={<Link href="/dashboard/add-prompt" className="btn-primary"><CirclePlus size={16} /> Add prompt</Link>} />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : loading ? (
        <div className="grid gap-4 sm:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <StatCard icon={<FileText size={22} />} label="Total prompts" value={data.totalPrompts} tone="indigo" />
            <StatCard icon={<Copy size={22} />} label="Total copies" value={data.totalCopies.toLocaleString()} tone="purple" />
            <StatCard icon={<Bookmark size={22} />} label="Total bookmarks" value={data.totalBookmarks.toLocaleString()} tone="pink" />
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <ChartCard title="Total copies per prompt" empty={!data.copiesPerPrompt.length}>
              <BarChartBox data={data.copiesPerPrompt} xKey="title" yKey="copies" name="Copies" />
            </ChartCard>
            <ChartCard title="Prompt growth" empty={!data.growth.length}>
              <LineChartBox data={data.growth} xKey="month" yKey="prompts" name="Prompts" />
            </ChartCard>
          </div>
        </>
      )}
    </div>
  );
}

function UserHome() {
  const { user, isPremium } = useAuth();
  const mine = useAsync(() => api("/prompts/mine", { auth: true, query: { limit: 1 } }), []);
  const saved = useAsync(() => api("/bookmarks/mine", { auth: true }), []);
  const reviews = useAsync(() => api("/reviews/mine", { auth: true }), []);
  const n = (s, f) => (s.loading ? "..." : f(s.data));

  return (
    <div>
      <PageHeader title={`Welcome back, ${user.name?.split(" ")[0] ?? ""}`} subtitle="Here is a quick overview of your account." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={<FileText size={22} />} label="My prompts" value={n(mine, (d) => d?.total ?? 0)} tone="indigo" />
        <StatCard icon={<Bookmark size={22} />} label="Saved prompts" value={n(saved, (d) => d?.length ?? 0)} tone="purple" />
        <StatCard icon={<MessageSquare size={22} />} label="My reviews" value={n(reviews, (d) => d?.length ?? 0)} tone="pink" />
      </div>
      {!isPremium && (
        <div className="card flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-black">Go Premium for $5</h3>
            <p className="mt-1 text-sm text-muted">Unlock every premium prompt and add unlimited prompts.</p>
          </div>
          <Link href="/payment?returnTo=/dashboard" className="btn-primary"><Crown size={16} /> Upgrade</Link>
        </div>
      )}
    </div>
  );
}

export default function DashboardHome() {
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (role === "admin") router.replace("/dashboard/admin");
  }, [role, router]);

  if (role === "admin") return <PageLoader />;
  return role === "creator" ? <CreatorHome /> : <UserHome />;
}
