"use client";
import Link from "next/link";
import { Copy, Eye, Lock, Star } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Thumbnail } from "@/components/ui/kit";
import { loginUrl } from "@/lib/utils";

const DIFF = {
  Beginner: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Intermediate: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  Pro: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

export default function PromptCard({ prompt }) {
  const { user } = useAuth();
  const details = `/all-prompts/${prompt._id}`;
  // not logged in: View Details goes to login (then comes back)
  const href = user ? details : loginUrl(details);

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5">
      <div className="relative">
        <Thumbnail src={prompt.thumbnail} tool={prompt.aiTool} />
        {prompt.visibility === "private" && (
          <span className="badge absolute right-3 top-3 bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow">
            <Lock size={11} /> Premium
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="badge bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">{prompt.aiTool}</span>
          <span className="badge bg-surface-2 text-muted">{prompt.category}</span>
          <span className={`badge ${DIFF[prompt.difficulty] || DIFF.Beginner}`}>{prompt.difficulty}</span>
        </div>

        <h3 className="line-clamp-1 text-base font-bold tracking-tight">{prompt.title}</h3>
        <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-relaxed text-muted">{prompt.description}</p>

        <p className="mt-3 text-xs text-muted">
          by <span className="font-semibold text-fg">{prompt.creatorName || "Anonymous"}</span>
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <div className="flex items-center gap-3 text-xs font-semibold text-muted">
            <span className="flex items-center gap-1"><Copy size={13} /> {(prompt.copyCount || 0).toLocaleString()}</span>
            {prompt.reviewCount > 0 && (
              <span className="flex items-center gap-1"><Star size={13} className="fill-amber-400 text-amber-400" /> {prompt.avgRating}</span>
            )}
          </div>
          <Link href={href} className="btn-ghost btn-sm group-hover:border-indigo-500/50">
            View Details <Eye size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
