"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDate } from "@/lib/utils";
import { PageHeader, Pagination, ErrorBox, TableSkeleton, EmptyState, StatCard } from "@/components/ui/kit";
import { DollarSign } from "lucide-react";

export default function AdminPaymentsPage() {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useAsync(() => api("/admin/payments", { auth: true, query: { page } }), [page]);

  return (
    <div>
      <PageHeader title="All payments" subtitle="Every Premium purchase made through Stripe." />
      {data && <div className="mb-6 max-w-xs"><StatCard icon={<DollarSign size={22} />} label="Total revenue" value={`$${data.revenue.toFixed(2)}`} tone="emerald" /></div>}
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <div className="card overflow-hidden">
          {loading ? <TableSkeleton /> : !data.items.length ? <div className="p-6"><EmptyState title="No payments yet" /></div> : (
            <div className="overflow-x-auto">
              <table className="tbl">
                <thead><tr><th>Transaction ID</th><th>Email</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {data.items.map((p) => (
                    <tr key={p._id}>
                      <td className="max-w-[220px] truncate font-mono text-xs">{p.transactionId || p.sessionId || "-"}</td>
                      <td>{p.email}</td>
                      <td className="font-bold">${Number(p.amount || 0).toFixed(2)}</td>
                      <td><span className="badge bg-emerald-500/10 capitalize text-emerald-700 dark:text-emerald-400">{p.status}</span></td>
                      <td className="whitespace-nowrap text-muted">{formatDate(p.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
    </div>
  );
}
