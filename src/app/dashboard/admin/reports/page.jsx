"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, TriangleAlert, ShieldCheck, ExternalLink } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatusBadge, ConfirmModal, ErrorBox, TableSkeleton, EmptyState, Spinner } from "@/components/ui/kit";

const FILTERS = ["pending", "removed", "warned", "dismissed"];

export default function AdminReportsPage() {
  const [status, setStatus] = useState("pending");
  const { data, loading, error, reload } = useAsync(() => api("/admin/reports", { auth: true, query: { status } }), [status]);
  const [confirmRemove, setConfirmRemove] = useState(null);
  const [busy, setBusy] = useState("");

  const act = async (report, action) => {
    setBusy(`${action}${report._id}`);
    try {
      await api(`/admin/reports/${report._id}`, { method: "PATCH", auth: true, body: { action } });
      notify.success({ remove: "Prompt removed", warn: "Creator warned", dismiss: "Report dismissed" }[action]);
      setConfirmRemove(null);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div>
      <PageHeader title="Reported prompts" subtitle="Decide what happens to prompts users flagged." />
      <div className="mb-4 flex flex-wrap gap-2" role="tablist">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={status === f} onClick={() => setStatus(f)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-bold capitalize transition ${status === f ? "border-transparent bg-gradient-to-r from-indigo-600 to-purple-600 text-white" : "border-line bg-surface text-muted hover:text-fg"}`}>
            {f}
          </button>
        ))}
      </div>

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <div className="card overflow-hidden">
          {loading ? <TableSkeleton /> : !data.length ? <div className="p-6"><EmptyState title={`No ${status} reports`} /></div> : (
            <div className="overflow-x-auto">
              <table className="tbl min-w-[900px]">
                <thead><tr><th>Prompt</th><th>Creator</th><th>Reported by</th><th>Reason</th><th>Status</th><th>Date</th><th className="text-right">Actions</th></tr></thead>
                <tbody>
                  {data.map((r) => (
                    <tr key={r._id}>
                      <td className="max-w-[200px]">
                        <p className="truncate font-semibold">{r.promptTitle}</p>
                        {r.promptExists && <Link href={`/all-prompts/${r.promptId}`} className="inline-flex items-center gap-1 text-xs text-accent hover:underline">View <ExternalLink size={11} /></Link>}
                      </td>
                      <td>{r.creatorName}</td>
                      <td>{r.reporterName}</td>
                      <td className="max-w-[240px]">
                        <p className="font-semibold">{r.reason}</p>
                        {r.description && <p className="line-clamp-2 text-xs text-muted">{r.description}</p>}
                      </td>
                      <td><StatusBadge status={r.status} /></td>
                      <td className="whitespace-nowrap text-muted">{formatDate(r.createdAt)}</td>
                      <td>
                        {r.status === "pending" && (
                          <div className="flex flex-wrap justify-end gap-1.5">
                            <button className="btn-danger btn-sm" onClick={() => setConfirmRemove(r)}><Trash2 size={14} /> Remove</button>
                            <button className="btn-ghost btn-sm text-amber-600 dark:text-amber-400" disabled={busy === `warn${r._id}`} onClick={() => act(r, "warn")}>
                              {busy === `warn${r._id}` ? <Spinner size={13} /> : <TriangleAlert size={14} />} Warn
                            </button>
                            <button className="btn-ghost btn-sm" disabled={busy === `dismiss${r._id}`} onClick={() => act(r, "dismiss")}>
                              {busy === `dismiss${r._id}` ? <Spinner size={13} /> : <ShieldCheck size={14} />} Not harmful
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <ConfirmModal open={!!confirmRemove} onClose={() => setConfirmRemove(null)} onConfirm={() => act(confirmRemove, "remove")} loading={busy.startsWith("remove")} title="Remove this prompt?" message={`"${confirmRemove?.promptTitle}" will be permanently deleted from the marketplace.`} confirmText="Remove prompt" />
    </div>
  );
}
