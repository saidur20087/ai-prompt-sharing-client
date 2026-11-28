"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, BookmarkMinus } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { PageHeader, EmptyState, ErrorBox, TableSkeleton, Spinner } from "@/components/ui/kit";
import { formatDate } from "@/lib/utils";

export default function SavedPromptsPage() {
  const { data, loading, error, reload } = useAsync(() => api("/bookmarks/mine", { auth: true }), []);
  const [busyId, setBusyId] = useState(null);

  const remove = async (id) => {
    setBusyId(id);
    try {
      await api("/bookmarks/toggle", { method: "POST", auth: true, body: { promptId: id } });
      notify.success("Bookmark removed");
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <PageHeader title="Saved prompts" subtitle="Prompts you bookmarked." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <div className="card overflow-hidden">
          {loading ? <TableSkeleton /> : !data.length ? (
            <div className="p-6"><EmptyState title="No saved prompts yet" action={<Link href="/all-prompts" className="btn-primary">Browse prompts</Link>} /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="tbl">
                <thead><tr><th>Title</th><th>AI tool</th><th>Category</th><th>Creator</th><th>Saved</th><th className="text-right">Actions</th></tr></thead>
                <tbody>
                  {data.map((p) => (
                    <tr key={p._id}>
                      <td className="max-w-[260px] truncate font-semibold">{p.title}</td>
                      <td>{p.aiTool}</td>
                      <td>{p.category}</td>
                      <td>{p.creatorName}</td>
                      <td className="whitespace-nowrap text-muted">{formatDate(p.savedAt)}</td>
                      <td>
                        <div className="flex justify-end gap-2">
                          <Link href={`/all-prompts/${p._id}`} className="btn-ghost btn-sm"><Eye size={14} /> View</Link>
                          <button className="btn-danger btn-sm" disabled={busyId === p._id} onClick={() => remove(p._id)}>
                            {busyId === p._id ? <Spinner size={14} /> : <BookmarkMinus size={14} />} Remove
                          </button>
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
    </div>
  );
}
