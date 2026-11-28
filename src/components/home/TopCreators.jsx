"use client";

import { motion } from "framer-motion";
import { Copy, FileText, Star } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { Avatar, Skeleton, EmptyState } from "@/components/ui/kit";
import SectionHeading from "./SectionHeading";

export default function TopCreators() {
  // MongoDB aggregation: group by creator, sum copies, sort, limit
  const { data, loading } = useAsync(() => api("/stats/top-creators"), []);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Top creators" title="Meet the people behind the" highlight="best prompts" />
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40" />)}
          </div>
        ) : !data?.length ? (
          <EmptyState title="No creators yet" />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((c, i) => (
              <motion.div
                key={c.name + i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="card p-6"
              >
                <div className="flex items-center gap-4">
                  <Avatar src={c.photo} name={c.name} size={52} />
                  <div className="min-w-0">
                    <h3 className="truncate font-bold">{c.name}</h3>
                    <p className="text-xs text-muted">Top Creator #{i + 1}</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center text-xs">
                  <div><FileText size={14} className="mx-auto mb-1 text-muted" /><b className="block text-sm">{c.promptCount}</b>Prompts</div>
                  <div><Copy size={14} className="mx-auto mb-1 text-muted" /><b className="block text-sm">{(c.totalCopies || 0).toLocaleString()}</b>Copies</div>
                  <div><Star size={14} className="mx-auto mb-1 text-amber-400" /><b className="block text-sm">{c.avgRating || "-"}</b>Rating</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
