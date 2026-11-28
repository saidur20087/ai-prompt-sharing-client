"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { Avatar, StarRating, Skeleton, EmptyState } from "@/components/ui/kit";
import { formatDate } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

export default function Reviews() {
  const { data, loading } = useAsync(() => api("/reviews/latest"), []);

  return (
    <section className="border-y border-line bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Customer reviews" title="Loved by" highlight="prompt engineers" text="Real ratings from people who used the prompts." />
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-44" />)}
          </div>
        ) : !data?.length ? (
          <EmptyState title="No reviews yet" text="Be the first to review a prompt." />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((r, i) => (
              <motion.figure
                key={r._id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.45 }}
                whileHover={{ y: -4 }}
                className="card flex h-full flex-col p-6"
              >
                <Quote size={22} className="mb-3 text-indigo-500/60" />
                <blockquote className="flex-1 text-sm leading-relaxed">{r.comment}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <Avatar src={r.userPhoto} name={r.userName} size={40} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{r.userName}</p>
                    <p className="truncate text-xs text-muted">on {r.promptTitle} · {formatDate(r.createdAt)}</p>
                  </div>
                  <StarRating value={r.rating} />
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
