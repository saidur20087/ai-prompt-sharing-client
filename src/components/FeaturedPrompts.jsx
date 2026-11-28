"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import PromptCard from "@/components/PromptCard";
import { PromptCardSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

export default function FeaturedPrompts() {
  // server uses MongoDB .limit(6)
  const { data, loading, error, reload } = useAsync(() => api("/prompts/featured"), []);

  return (
    <section className="border-y border-line bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
            <Sparkles size={12} /> Hot &amp; Trending</span>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Featured AI Prompts</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted">The most copied, highest rated prompts picked by our community and admins.</p>
        </motion.div>

        {error ? (
          <ErrorBox message={error.message} onRetry={reload} />
        ) : loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <PromptCardSkeleton key={i} />)}
          </div>
        ) : data.length === 0 ? (
          <EmptyState title="No prompts yet" text="Approved prompts will appear here." />
        ) : (
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((p) => (
              <motion.div key={p._id} variants={item}><PromptCard prompt={p} /></motion.div>
            ))}
          </motion.div>
        )}

        <div className="mt-12 flex justify-center">
          <Link href="/all-prompts" className="btn-ghost px-6 py-3">Explore all prompts <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
