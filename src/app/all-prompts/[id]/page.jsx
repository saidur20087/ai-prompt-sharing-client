"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Copy, Bookmark, BookmarkCheck, Flag, Lock, Crown, Terminal, Link2 } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import RequireAuth from "@/components/RequireAuth";
import ReportModal from "@/components/ReportModal";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { Avatar, StarRating, StarInput, Spinner, PageLoader, ErrorBox, Thumbnail, EmptyState } from "@/components/ui/kit";

export default function PromptDetailsPage() {
  const { id } = useParams();
  return (
    <RequireAuth>
      <Details key={id} id={id} />
    </RequireAuth>
  );
}

function Details({ id }) {
  const router = useRouter();
  const { role } = useAuth();
  const prompt = useAsync(() => api(`/prompts/${id}`, { auth: true }), [id]);
  const reviews = useAsync(() => api(`/prompts/${id}/reviews`), [id]);

  const [bookmarked, setBookmarked] = useState(null); // null = use server value
  const [copies, setCopies] = useState(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState("");

  if (prompt.loading) return <PageLoader label="Loading prompt..." />;
  if (prompt.error) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <ErrorBox message={prompt.error.status === 404 ? "This prompt does not exist or is not available." : prompt.error.message} />
        <div className="mt-4 text-center"><Link href="/all-prompts" className="btn-ghost">Back to marketplace</Link></div>
      </div>
    );
  }

  const p = prompt.data;
  const isBookmarked = bookmarked ?? p.isBookmarked;
  const copyCount = copies ?? p.copyCount ?? 0;
  const paymentHref = `/payment?returnTo=${encodeURIComponent(`/all-prompts/${id}`)}`;

  const toggleBookmark = async () => {
    setBusy("bookmark");
    try {
      const r = await api("/bookmarks/toggle", { method: "POST", auth: true, body: { promptId: id } });
      setBookmarked(r.bookmarked);
      notify.success(r.bookmarked ? "Prompt bookmarked" : "Bookmark removed");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  const copyPrompt = async () => {
    setBusy("copy");
    try {
      await navigator.clipboard.writeText(p.promptContent);
      const r = await api(`/prompts/${id}/copy`, { method: "POST", auth: true });
      setCopies(r.copyCount);
      notify.success("Prompt copied to clipboard");
    } catch (err) {
      notify.error(err.message || "Could not copy");
    } finally {
      setBusy("");
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!rating) return notify.error("Please choose a star rating");
    setBusy("review");
    try {
      await api("/reviews", { method: "POST", auth: true, body: { promptId: id, rating, comment } });
      notify.success("Review saved");
      setRating(0);
      setComment("");
      reviews.reload();
      prompt.reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  const share = (kind) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`${p.title} on PromptCraft`);
    const links = {
      x: `https://x.com/intent/post?text=${text}&url=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };
    window.open(links[kind], "_blank", "noopener,noreferrer");
  };
  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    notify.success("Link copied");
  };

  const canReview = !p.locked && !p.isOwner;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <button onClick={() => router.back()} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent">
        <ArrowLeft size={16} /> Back
      </button>

      {p.status !== "approved" && (
        <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm font-semibold text-amber-700 dark:text-amber-400">
          This prompt is <b className="capitalize">{p.status}</b> and only visible to you{role === "admin" ? " (admin)" : ""}.
          {p.rejectionFeedback && <span className="block font-normal">Feedback: {p.rejectionFeedback}</span>}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* main column */}
        <div className="space-y-6 lg:col-span-2">
          <div className="card overflow-hidden">
            <Thumbnail src={p.thumbnail} tool={p.aiTool} className="h-52" />
            <div className="p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="badge bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">{p.aiTool}</span>
                <span className="badge bg-surface-2 text-muted">{p.category}</span>
                <span className="badge bg-surface-2 text-muted">{p.difficulty}</span>
                {p.visibility === "private" && <span className="badge bg-gradient-to-r from-amber-500 to-orange-500 text-black"><Crown size={11} /> Premium</span>}
              </div>
              <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{p.title}</h1>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
              {p.tags?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => <span key={t} className="rounded-lg border border-line px-2.5 py-1 text-xs text-muted">#{t}</span>)}
                </div>
              )}
            </div>
          </div>

          {/* prompt content */}
          <div className="card p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-muted"><Terminal size={15} /> Prompt content</h2>
              <button className="btn-primary btn-sm" onClick={copyPrompt} disabled={p.locked || busy === "copy"}>
                {busy === "copy" ? <Spinner size={13} className="text-white" /> : <Copy size={14} />} Copy prompt
              </button>
            </div>

            {p.locked ? (
              <div className="relative overflow-hidden rounded-xl bg-slate-900 p-5">
                <pre aria-hidden="true" className="select-none whitespace-pre-wrap font-mono text-xs leading-relaxed text-emerald-400 blur-sm">
{`You are an expert assistant. Follow these steps carefully:
1. Read the context provided by the user.
2. Break the task into small, ordered actions.
3. Produce a clear answer with examples.
4. Finish with a short summary and next steps.
This prompt content is hidden for free accounts.`}
                </pre>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900/70 p-4 text-center">
                  <Lock className="text-amber-400" size={28} />
                  <p className="text-sm font-bold text-white">Premium prompt</p>
                  <Link href={paymentHref} className="btn-primary"><Crown size={15} /> Subscribe to Premium</Link>
                </div>
              </div>
            ) : (
              <pre className="whitespace-pre-wrap rounded-xl bg-slate-900 p-5 font-mono text-xs leading-relaxed text-emerald-400">{p.promptContent}</pre>
            )}

            {p.usageInstructions && !p.locked && (
              <div className="mt-5">
                <h3 className="mb-1 text-xs font-black uppercase tracking-wider text-muted">Usage instructions</h3>
                <p className="text-sm leading-relaxed">{p.usageInstructions}</p>
              </div>
            )}
          </div>

          {/* reviews */}
          <div className="card p-6">
            <h2 className="mb-5 text-lg font-black tracking-tight">Reviews &amp; ratings</h2>

            {canReview ? (
              <form onSubmit={submitReview} className="mb-8 space-y-3 rounded-xl border border-line bg-bg p-4">
                <p className="text-sm font-bold">Rate this prompt</p>
                <StarInput value={rating} onChange={setRating} />
                <textarea className="input min-h-24" required minLength={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write your review..." aria-label="Review comment" />
                <button type="submit" className="btn-primary" disabled={busy === "review"}>{busy === "review" && <Spinner size={14} className="text-white" />} Submit review</button>
              </form>
            ) : (
              <p className="mb-6 rounded-xl border border-line bg-bg p-4 text-sm text-muted">
                {p.locked ? "Subscribe to Premium to rate and review this prompt." : "You cannot review your own prompt."}
              </p>
            )}

            {reviews.loading ? (
              <Spinner />
            ) : !reviews.data?.length ? (
              <EmptyState title="No reviews yet" text="Be the first to share your experience." />
            ) : (
              <ul className="space-y-5">
                {reviews.data.map((r) => (
                  <li key={r._id} className="flex gap-3 border-b border-line pb-5 last:border-0 last:pb-0">
                    <Avatar src={r.userPhoto} name={r.userName} size={40} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold">{r.userName}</p>
                          <p className="text-xs text-muted">{r.userEmail}</p>
                        </div>
                        <div className="text-right">
                          <StarRating value={r.rating} />
                          <p className="text-xs text-muted">{formatDate(r.createdAt)}</p>
                        </div>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed">{r.comment}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* sidebar */}
        <aside className="space-y-6">
          <div className="card space-y-3 p-6">
            <button className={isBookmarked ? "btn-primary w-full" : "btn-ghost w-full"} onClick={toggleBookmark} disabled={busy === "bookmark"} aria-pressed={isBookmarked}>
              {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />} {isBookmarked ? "Bookmarked" : "Bookmark prompt"}
            </button>
            {!p.isOwner && (
              <button className="btn-danger w-full" onClick={() => setReportOpen(true)}><Flag size={16} /> Report prompt</button>
            )}
          </div>

          <div className="card p-6">
            <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-muted">Creator</h3>
            <div className="flex items-center gap-3">
              <Avatar src={p.creatorPhoto} name={p.creatorName} size={48} />
              <div>
                <p className="font-bold">{p.creatorName}</p>
                <p className="text-xs text-muted">Prompt creator</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-muted">Stats</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Copies</dt><dd className="font-bold">{copyCount.toLocaleString()}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Rating</dt><dd className="flex items-center gap-2 font-bold">{p.reviewCount ? p.avgRating : "-"} <StarRating value={p.avgRating} size={12} /></dd></div>
              <div className="flex justify-between"><dt className="text-muted">Reviews</dt><dd className="font-bold">{p.reviewCount || 0}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Added</dt><dd className="font-bold">{formatDate(p.createdAt)}</dd></div>
            </dl>
          </div>

          <div className="card p-6">
            <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-muted">Share</h3>
            <div className="flex gap-2">
              <button onClick={() => share("x")} className="btn-ghost btn-sm" aria-label="Share on X"><FaXTwitter size={15} /></button>
              <button onClick={() => share("linkedin")} className="btn-ghost btn-sm" aria-label="Share on LinkedIn"><FaLinkedinIn size={15} /></button>
              <button onClick={() => share("facebook")} className="btn-ghost btn-sm" aria-label="Share on Facebook"><FaFacebookF size={15} /></button>
              <button onClick={copyLink} className="btn-ghost btn-sm" aria-label="Copy link"><Link2 size={15} /></button>
            </div>
          </div>
        </aside>
      </div>

      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} promptId={id} />
    </div>
  );
}
