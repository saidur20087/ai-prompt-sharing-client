"use client";
import { useEffect, useState } from "react";
import { LoaderCircle, X, ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { hueFrom, initials } from "@/lib/utils";

/* ---------- loading ---------- */
export function Spinner({ size = 20, className = "" }) {
  return <LoaderCircle size={size} className={`animate-spin text-indigo-500 ${className}`} aria-label="Loading" />;
}

export function PageLoader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <Spinner size={32} />
      <p className="text-xs font-medium text-muted">{label}</p>
    </div>
  );
}

export const Skeleton = ({ className = "" }) => <div className={`skeleton rounded-xl ${className}`} />;

export function PromptCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Skeleton className="h-36 rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="mt-4 h-9 w-full" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-10 w-full" />
      ))}
    </div>
  );
}

/* ---------- modal ---------- */
export function Modal({ open, onClose, title, children, wide = false }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`card max-h-[90vh] w-full overflow-y-auto p-6 shadow-2xl ${wide ? "max-w-2xl" : "max-w-md"}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-lg font-black tracking-tight">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-fg" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ConfirmModal({ open, onClose, onConfirm, title, message, confirmText = "Confirm", danger = true, loading = false }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn-ghost" onClick={onClose} disabled={loading}>Cancel</button>
        <button className={danger ? "btn-danger" : "btn-primary"} onClick={onConfirm} disabled={loading}>
          {loading && <Spinner size={14} />} {confirmText}
        </button>
      </div>
    </Modal>
  );
}

/* ---------- pagination ---------- */
export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const nums = Array.from({ length: Math.min(5, pages) }, (_, i) => start + i);
  const base = "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 text-sm font-semibold transition";
  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button className={`${base} border-line bg-surface hover:bg-surface-2 disabled:opacity-40`} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <ChevronLeft size={16} />
      </button>
      {nums.map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          aria-current={n === page ? "page" : undefined}
          className={`${base} ${n === page ? "border-transparent bg-gradient-to-r from-indigo-600 to-purple-600 text-white" : "border-line bg-surface hover:bg-surface-2"}`}
        >
          {n}
        </button>
      ))}
      <button className={`${base} border-line bg-surface hover:bg-surface-2 disabled:opacity-40`} disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page">
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}

/* ---------- rating ---------- */
export function StarRating({ value = 0, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) =>
        n <= Math.round(value) ? (
          <FaStar key={n} size={size} className="text-amber-400" />
        ) : (
          <FaRegStar key={n} size={size} className="text-muted" />
        )
      )}
    </span>
  );
}

export function StarInput({ value, onChange }) {
  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={n === value}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onChange(n)}
          className="cursor-pointer p-0.5 transition hover:scale-110"
        >
          {n <= value ? <FaStar size={24} className="text-amber-400" /> : <FaRegStar size={24} className="text-muted" />}
        </button>
      ))}
    </div>
  );
}

/* ---------- misc ---------- */
export function Avatar({ src, name, size = 40, className = "" }) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size };
  if (!src || failed) {
    return (
      <span
        style={{ ...style, fontSize: size * 0.38 }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 font-bold text-white ${className}`}
      >
        {initials(name)}
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={name || "avatar"} style={style} onError={() => setFailed(true)} className={`shrink-0 rounded-full object-cover ${className}`} />;
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-14 text-center">
      <span className="mb-3 rounded-2xl bg-surface-2 p-3 text-muted"><Inbox size={24} /></span>
      <h3 className="text-sm font-bold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-xs text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
      <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">{message || "Something went wrong"}</p>
      {onRetry && <button className="btn-ghost btn-sm mt-3" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function StatCard({ icon, label, value, tone = "indigo" }) {
  const tones = {
    indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    pink: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  };
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className={`rounded-xl p-3 ${tones[tone]}`}>{icon}</span>
      <div>
        <p className="text-2xl font-black tracking-tight">{value}</p>
        <p className="text-xs font-semibold text-muted">{label}</p>
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    approved: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    rejected: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
    removed: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
    warned: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    dismissed: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  };
  return <span className={`badge capitalize ${map[status] || map.pending}`}>{status}</span>;
}

export function Thumbnail({ src, tool, className = "h-36" }) {
  const hue = hueFrom(tool || "AI");
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" className={`w-full object-cover ${className}`} />;
  }
  return (
    <div
      className={`flex w-full items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 70% 45%), hsl(${(hue + 60) % 360} 70% 35%))` }}
      aria-hidden="true"
    >
      <span className="font-mono text-2xl font-black text-white/90">{`{ ${(tool || "AI").slice(0, 12)} }`}</span>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-black tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
