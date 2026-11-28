"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, EmptyState, ErrorBox, TableSkeleton, StarRating, ConfirmModal } from "@/components/ui/kit";

export default function MyReviewsPage() {
  const { data, loading, error, reload } = useAsync(() => api("/reviews/mine", { auth: true }), []);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  const remove = async () => {
    setBusy(true);
    try {
      await api(`/reviews/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success("Review deleted");
      setToDelete(null);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title="My reviews" subtitle="Reviews you have written." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <div className="card overflow-hidden">
          {loading ? <TableSkeleton /> : !data.length ? (
            <div className="p-6"><EmptyState title="You have not reviewed any prompt yet" action={<Link href="/all-prompts" className="btn-primary">Find a prompt to review</Link>} /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="tbl">
                <thead><tr><th>Prompt</th><th>Rating</th><th>Comment</th><th>Date</th><th className="text-right">Action</th></tr></thead>
                <tbody>
                  {data.map((r) => (
                    <tr key={r._id}>
                      <td className="max-w-[200px] truncate font-semibold">
                        {r.promptTitle ? <Link href={`/all-prompts/${r.promptId}`} className="hover:text-accent">{r.promptTitle}</Link> : <span className="text-muted">Deleted prompt</span>}
                      </td>
                      <td><StarRating value={r.rating} /></td>
                      <td className="max-w-[320px]"><p className="line-clamp-2">{r.comment}</p></td>
                      <td className="whitespace-nowrap text-muted">{formatDate(r.createdAt)}</td>
                      <td className="text-right"><button className="btn-danger btn-sm" onClick={() => setToDelete(r)} aria-label="Delete review"><Trash2 size={14} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={busy} title="Delete review?" message="This review will be removed and the prompt rating recalculated." confirmText="Delete" />
    </div>
  );
}
