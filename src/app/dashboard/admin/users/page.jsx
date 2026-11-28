"use client";

import { useEffect, useState } from "react";
import { Trash2, Crown, Search } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { ROLES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { PageHeader, Avatar, Pagination, ConfirmModal, ErrorBox, TableSkeleton, EmptyState } from "@/components/ui/kit";

export default function AdminUsersPage() {
  const { user: me } = useAuth();
  const [page, setPage] = useState(1);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const { data, loading, error, reload } = useAsync(() => api("/admin/users", { auth: true, query: { page, search } }), [page, search]);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setSearch(input.trim()); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [input]);

  const changeRole = async (u, role) => {
    try {
      await api(`/admin/users/${u._id}/role`, { method: "PATCH", auth: true, body: { role } });
      notify.success(`${u.name} is now ${role}`);
      reload();
    } catch (err) {
      notify.error(err.message);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await api(`/admin/users/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success("User deleted");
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
      <PageHeader title="All users" subtitle="Change roles or remove accounts." />
      <div className="relative mb-4 max-w-sm">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input className="input pl-10" placeholder="Search name or email..." value={input} onChange={(e) => setInput(e.target.value)} aria-label="Search users" />
      </div>

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <div className="card overflow-hidden">
          {loading ? <TableSkeleton /> : !data.items.length ? <div className="p-6"><EmptyState title="No users found" /></div> : (
            <div className="overflow-x-auto">
              <table className="tbl">
                <thead><tr><th>User</th><th>Email</th><th>Plan</th><th>Joined</th><th>Role</th><th className="text-right">Action</th></tr></thead>
                <tbody>
                  {data.items.map((u) => {
                    const isMe = u.email === me.email;
                    return (
                      <tr key={u._id}>
                        <td><div className="flex items-center gap-3"><Avatar src={u.image} name={u.name} size={34} /><span className="font-semibold">{u.name}</span></div></td>
                        <td className="text-muted">{u.email}</td>
                        <td>{u.isPremium ? <span className="badge bg-amber-500/10 text-amber-700 dark:text-amber-400"><Crown size={11} /> Premium</span> : <span className="badge bg-surface-2 text-muted">Free</span>}</td>
                        <td className="whitespace-nowrap text-muted">{formatDate(u.createdAt)}</td>
                        <td>
                          <select className="input w-32 py-1.5 capitalize" value={u.role} disabled={isMe} onChange={(e) => changeRole(u, e.target.value)} aria-label={`Role for ${u.name}`}>
                            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                          </select>
                        </td>
                        <td className="text-right"><button className="btn-danger btn-sm" disabled={isMe} onClick={() => setToDelete(u)} aria-label={`Delete ${u.name}`}><Trash2 size={14} /></button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={busy} title="Delete user?" message={`${toDelete?.name} and all of their prompts, reviews and bookmarks will be permanently deleted.`} confirmText="Delete user" />
    </div>
  );
}
