"use client";

import { Users, FileText, MessageSquare, Copy, DollarSign } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { PageHeader, StatCard, ErrorBox, Skeleton } from "@/components/ui/kit";
import { ChartCard, PieChartBox, BarChartBox } from "@/components/dashboard/charts";

export default function AdminAnalyticsPage() {
  const { data, loading, error, reload } = useAsync(() => api("/admin/analytics", { auth: true }), []);

  return (
    <div>
      <PageHeader title="Platform analytics" subtitle="A live summary of the whole marketplace." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard icon={<Users size={22} />} label="Total users" value={data.totalUsers} tone="indigo" />
            <StatCard icon={<FileText size={22} />} label="Total prompts" value={data.totalPrompts} tone="purple" />
            <StatCard icon={<MessageSquare size={22} />} label="Total reviews" value={data.totalReviews} tone="pink" />
            <StatCard icon={<Copy size={22} />} label="Total copies" value={data.totalCopies.toLocaleString()} tone="amber" />
            <StatCard icon={<DollarSign size={22} />} label="Revenue" value={`$${data.totalRevenue.toFixed(2)}`} tone="emerald" />
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <ChartCard title="Prompts by status" empty={!data.totalPrompts}>
              <PieChartBox data={data.promptsByStatus} nameKey="status" valueKey="count" />
            </ChartCard>
            <ChartCard title="Copies by AI tool" empty={!data.topTools.length}>
              <BarChartBox data={data.topTools} xKey="tool" yKey="copies" name="Copies" />
            </ChartCard>
          </div>
        </>
      )}
    </div>
  );
}
