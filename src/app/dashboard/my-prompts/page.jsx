"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2, ChartColumn, Copy, Bookmark, Star, Plus } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import {
  PageHeader, StatusBadge, Pagination, ConfirmModal, Modal, EmptyState, ErrorBox, TableSkeleton, Spinner,
} from "@/components/ui/kit";

function AnalyticsModal({ prompt, onClose }) {
  const { data, loading, error } = useAsync(() => (prompt ? api(`/prompts/${prompt._id}/analytics`, { auth: true }) : null), [prompt?._id]);
  return (
    <Modal open={!!prompt} onClose={onClose} title={`Analytics: ${prompt?.title ?? ""}`}>
      {loading ? <Spinner /> : error ? <ErrorBox message={error.message} /> : data && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-3 text-center">
            {[[Copy, "Copies", data.copyCount], [Bookmark, "Bookmarks", data.bookmarkCount], [Star, "Avg rating", data.reviewCount ? data.avgRating : "-"]].map(([Icon, label, v]) => (
              <div key={label} className="rounded-xl border border-line bg-bg p-3">
                <Icon size={16} className="mx-auto mb-1 text-muted" />
                <p className="text-xl font-black">{v}</p>
                <p className="text-xs text-muted">{label}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="label">Rating breakdown ({data.reviewCount} reviews)</p>
            <div className="space-y-2">
              {data.ratingBreakdown.map((r) => (
                <div key={r.star} className="flex items-center gap-3 text-xs">
                  <span className="w-8 shrink-0 font-semibold">{r.star} ★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500" style={{ width: `${data.reviewCount ? (r.count / data.reviewCount) * 100 : 0}%` }} />
                  </div>
                  <span className="w-6 text-right text-muted">{r.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default function MyPromptsPage() {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useAsync(() => api("/prompts/mine", { auth: true, query: { page, limit: 8 } }), [page]);
  const [toDelete, setToDelete] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api(`/prompts/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success("Prompt deleted");
      setToDelete(null);
      if (data.items.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="My prompts"
        subtitle="Everything you have submitted, with its moderation status."
        action={<Link href="/dashboard/add-prompt" className="btn-primary"><Plus size={16} /> Add prompt</Link>}
      />

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <div className="card overflow-hidden">
          {loading ? <TableSkeleton /> : data.items.length === 0 ? (
            <div className="p-6"><EmptyState title="You have not added any prompts" action={<Link href="/dashboard/add-prompt" className="btn-primary">Add your first prompt</Link>} /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="tbl">
                <thead>
                  <tr><th>Title</th><th>AI tool</th><th>Visibility</th><th>Status</th><th>Copies</th><th>Added</th><th className="text-right">Actions</th></tr>
                </thead>
                <tbody>
                  {data.items.map((p) => (
                    <tr key={p._id}>
                      <td className="max-w-[260px]">
                        <p className="truncate font-semibold">{p.title}</p>
                        {p.status === "rejected" && p.rejectionFeedback && (
                          <p className="mt-0.5 text-xs text-rose-600 dark:text-rose-400">Feedback: {p.rejectionFeedback}</p>
                        )}
                      </td>
                      <td>{p.aiTool}</td>
                      <td className="capitalize">{p.visibility === "private" ? "Premium" : "Public"}</td>
                      <td><StatusBadge status={p.status} /></td>
                      <td>{p.copyCount || 0}</td>
                      <td className="whitespace-nowrap text-muted">{formatDate(p.createdAt)}</td>
                      <td>
                        <div className="flex justify-end gap-2">
                          <button className="btn-ghost btn-sm" onClick={() => setAnalytics(p)} aria-label={`Analytics for ${p.title}`}><ChartColumn size={14} /></button>
                          <Link href={`/dashboard/edit-prompt/${p._id}`} className="btn-ghost btn-sm" aria-label={`Update ${p.title}`}><Pencil size={14} /></Link>
                          <button className="btn-danger btn-sm" onClick={() => setToDelete(p)} aria-label={`Delete ${p.title}`}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}

      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={confirmDelete} loading={deleting} title="Delete prompt?" message={`"${toDelete?.title}" and all its reviews will be permanently deleted.`} confirmText="Delete" />
      <AnalyticsModal prompt={analytics} onClose={() => setAnalytics(null)} />
    </div>
  );
}
