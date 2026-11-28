"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, X, Trash2, Star, Eye, Search } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatusBadge, Pagination, ConfirmModal, Modal, ErrorBox, TableSkeleton, EmptyState, Spinner } from "@/components/ui/kit";

const TABS = ["", "pending", "approved", "rejected"];

export default function AdminPromptsPage() {
  const [status, setStatus] = useState("pending");
  const [page, setPage] = useState(1);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const { data, loading, error, reload } = useAsync(() => api("/admin/prompts", { auth: true, query: { status, search, page } }), [status, search, page]);

  const [rejecting, setRejecting] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState("");

  useEffect(() => {
    const t = setTimeout(() => { setSearch(input.trim()); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [input]);

  const run = async (key, fn, okMsg) => {
    setBusy(key);
    try {
      await fn();
      notify.success(okMsg);
      reload();
      return true;
    } catch (err) {
      notify.error(err.message);
      return false;
    } finally {
      setBusy("");
    }
  };

  const approve = (p) => run(`a${p._id}`, () => api(`/admin/prompts/${p._id}/status`, { method: "PATCH", auth: true, body: { status: "approved" } }), "Prompt approved");
  const feature = (p) => run(`f${p._id}`, () => api(`/admin/prompts/${p._id}/feature`, { method: "PATCH", auth: true }), p.featured ? "Removed from featured" : "Prompt featured");

  const reject = async (e) => {
    e.preventDefault();
    const ok = await run("reject", () => api(`/admin/prompts/${rejecting._id}/status`, { method: "PATCH", auth: true, body: { status: "rejected", feedback } }), "Prompt rejected");
    if (ok) { setRejecting(null); setFeedback(""); }
  };
  const remove = async () => {
    const ok = await run("delete", () => api(`/prompts/${toDelete._id}`, { method: "DELETE", auth: true }), "Prompt deleted");
    if (ok) setToDelete(null);
  };

  return (
    <div>
      <PageHeader title="All prompts" subtitle="Review new submissions, feature the best ones." />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist">
          {TABS.map((t) => (
            <button key={t || "all"} role="tab" aria-selected={status === t} onClick={() => { setStatus(t); setPage(1); }}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-bold capitalize transition ${status === t ? "border-transparent bg-gradient-to-r from-indigo-600 to-purple-600 text-white" : "border-line bg-surface text-muted hover:text-fg"}`}>
              {t || "all"}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input pl-10" placeholder="Search title or creator..." value={input} onChange={(e) => setInput(e.target.value)} aria-label="Search prompts" />
        </div>
      </div>

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <div className="card overflow-hidden">
          {loading ? <TableSkeleton /> : !data.items.length ? <div className="p-6"><EmptyState title="No prompts here" /></div> : (
            <div className="overflow-x-auto">
              <table className="tbl min-w-[900px]">
                <thead><tr><th>Title</th><th>Creator</th><th>AI tool</th><th>Access</th><th>Status</th><th>Added</th><th className="text-right">Actions</th></tr></thead>
                <tbody>
                  {data.items.map((p) => (
                    <tr key={p._id}>
                      <td className="max-w-[240px]">
                        <p className="truncate font-semibold">{p.title}</p>
                        {p.featured && <span className="badge mt-1 bg-amber-500/10 text-amber-700 dark:text-amber-400"><Star size={10} /> Featured</span>}
                      </td>
                      <td>{p.creatorName}</td>
                      <td>{p.aiTool}</td>
                      <td>{p.visibility === "private" ? "Premium" : "Public"}</td>
                      <td><StatusBadge status={p.status} /></td>
                      <td className="whitespace-nowrap text-muted">{formatDate(p.createdAt)}</td>
                      <td>
                        <div className="flex flex-wrap justify-end gap-1.5">
                          <Link href={`/all-prompts/${p._id}`} className="btn-ghost btn-sm" aria-label="View prompt"><Eye size={14} /></Link>
                          {p.status !== "approved" && (
                            <button className="btn-ghost btn-sm text-emerald-600 dark:text-emerald-400" disabled={busy === `a${p._id}`} onClick={() => approve(p)}>
                              {busy === `a${p._id}` ? <Spinner size={13} /> : <Check size={14} />} Approve
                            </button>
                          )}
                          {p.status !== "rejected" && (
                            <button className="btn-ghost btn-sm text-amber-600 dark:text-amber-400" onClick={() => setRejecting(p)}><X size={14} /> Reject</button>
                          )}
                          {p.status === "approved" && (
                            <button className="btn-ghost btn-sm" disabled={busy === `f${p._id}`} onClick={() => feature(p)}>
                              <Star size={14} className={p.featured ? "fill-amber-400 text-amber-400" : ""} /> {p.featured ? "Unfeature" : "Feature"}
                            </button>
                          )}
                          <button className="btn-danger btn-sm" onClick={() => setToDelete(p)} aria-label="Delete prompt"><Trash2 size={14} /></button>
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

      <Modal open={!!rejecting} onClose={() => setRejecting(null)} title={`Reject "${rejecting?.title ?? ""}"`}>
        <form onSubmit={reject} className="space-y-4">
          <div>
            <label htmlFor="fb" className="label">Rejection feedback (required)</label>
            <textarea id="fb" className="input min-h-28" required minLength={5} maxLength={500} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Explain what the creator should fix..." />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" className="btn-ghost" onClick={() => setRejecting(null)}>Cancel</button>
            <button type="submit" className="btn-danger" disabled={busy === "reject"}>{busy === "reject" && <Spinner size={14} />} Reject prompt</button>
          </div>
        </form>
      </Modal>
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={busy === "delete"} title="Delete prompt?" message={`"${toDelete?.title}" will be permanently deleted with its reviews.`} confirmText="Delete" />
    </div>
  );
}
