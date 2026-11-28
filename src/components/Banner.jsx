"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Sparkles, Terminal, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { Skeleton } from "@/components/ui/kit";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Banner() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  // random trending tags come from a MongoDB aggregation ($unwind + $group + $sample)
  const { data: tags, loading } = useAsync(() => api("/prompts/tags/trending"), []);
  const { data: stats } = useAsync(() => api("/stats/public"), []);

  const go = (value) => {
    const v = value.trim();
    router.push(v ? `/all-prompts?search=${encodeURIComponent(v)}` : "/all-prompts");
  };

  return (
    <section className="relative overflow-hidden pb-16 pt-16 lg:pb-24 lg:pt-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-[500px] w-[500px] rounded-full bg-indigo-500/15 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-[500px] w-[500px] rounded-full bg-pink-500/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <Sparkles size={14} /> Next-Gen AI Prompt Hub</motion.div>

        <motion.h1 {...fade(0.1)} className="text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
          Unlock Creativity with Ultimate <span className="text-brand-gradient">AI Prompts</span>
        </motion.h1>

        <motion.p {...fade(0.2)} className="mx-auto mt-6 max-w-2xl text-base text-muted sm:text-lg">
          Discover, bookmark and share high-quality prompts for ChatGPT, Gemini, Claude and Midjourney. Boost your productivity and automate your workflow.
        </motion.p>

        <motion.form
          onSubmit={(e) => { e.preventDefault(); go(query); }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="card mx-auto mt-10 flex max-w-2xl items-center gap-2 p-2 shadow-xl shadow-indigo-500/5"
          role="search"
        >
          <Search size={20} className="ml-3 shrink-0 text-muted" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, tag or AI tool..."
            aria-label="Search prompts"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted"
          />
          <button type="submit" className="btn-primary shrink-0"><Terminal size={16} /> Explore</button>
        </motion.form>

        <motion.div {...fade(0.4)} className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="font-medium text-muted">Trending:</span>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-7 w-20" />)
            : (tags || []).map((t) => (
                <button
                  key={t}
                  onClick={() => go(t)}
                  className="cursor-pointer rounded-lg border border-line bg-surface px-3 py-1 text-xs font-medium text-muted transition hover:border-indigo-500/50 hover:text-fg"
                >
                  #{t}
                </button>
              ))}
        </motion.div>

        <motion.div {...fade(0.5)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/all-prompts" className="btn-primary px-6 py-3">Browse Prompts <ArrowRight size={16} /></Link>
          <Link href="/dashboard/add-prompt" className="btn-ghost px-6 py-3">Share Your Prompt</Link>
        </motion.div>

        {stats && (
          <motion.dl {...fade(0.6)} className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4">
            {[["Prompts", stats.prompts], ["Creators", stats.creators], ["Copies", stats.copies]].map(([label, n]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
                <dd className="text-2xl font-black">{(n || 0).toLocaleString()}</dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>
    </section>
  );
}
