"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Sparkles, X } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { CATEGORIES, AI_TOOLS, DIFFICULTIES, SORT_OPTIONS } from "@/lib/constants";
import PromptCard from "@/components/PromptCard";
import { PromptCardSkeleton, EmptyState, ErrorBox, Pagination } from "@/components/ui/kit";

const LIMIT = 9;

function Select({ label, value, onChange, options }) {
  return (
    <div className="min-w-0">
      <label className="label">{label}</label>
      <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </div>
  );
}

export default function AllPromptsClient() {
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [q, setQ] = useState(params.get("search") || "");
  const [filters, setFilters] = useState({
    category: params.get("category") || "",
    aiTool: params.get("aiTool") || "",
    difficulty: params.get("difficulty") || "",
    sort: params.get("sort") || "latest",
  });
  const [page, setPage] = useState(1);

  // debounce typing, then ask the server
  useEffect(() => {
    const t = setTimeout(() => {
      setQ(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  const setFilter = (key) => (value) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  };

  // search / filter / sort / pagination all happen on the server
  const { data, loading, error, reload } = useAsync(
    () => api("/prompts", { query: { search: q, ...filters, page, limit: LIMIT } }),
    [q, filters.category, filters.aiTool, filters.difficulty, filters.sort, page]
  );

  const hasFilters = q || filters.category || filters.aiTool || filters.difficulty;
  const clearAll = () => {
    setSearch("");
    setQ("");
    setFilters({ category: "", aiTool: "", difficulty: "", sort: "latest" });
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight">
          <Sparkles className="text-indigo-500" size={26} /> AI Prompt Marketplace
        </h1>
        <p className="mt-2 text-sm text-muted">Search, filter and sort approved prompts from the community.</p>
      </div>

      <div className="card mb-8 space-y-4 p-4 sm:p-5">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            className="input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, tag or AI tool..."
            aria-label="Search prompts"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select label="Category" value={filters.category} onChange={setFilter("category")} options={[{ value: "", label: "All categories" }, ...CATEGORIES.map((c) => ({ value: c, label: c }))]} />
          <Select label="AI Tool" value={filters.aiTool} onChange={setFilter("aiTool")} options={[{ value: "", label: "All tools" }, ...AI_TOOLS.map((c) => ({ value: c, label: c }))]} />
          <Select label="Difficulty" value={filters.difficulty} onChange={setFilter("difficulty")} options={[{ value: "", label: "All levels" }, ...DIFFICULTIES.map((c) => ({ value: c, label: c }))]} />
          <Select label="Sort by" value={filters.sort} onChange={setFilter("sort")} options={SORT_OPTIONS} />
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between text-sm text-muted">
        <span aria-live="polite">{loading ? "Loading..." : `${data?.total ?? 0} prompt${data?.total === 1 ? "" : "s"} found`}</span>
        {hasFilters && (
          <button onClick={clearAll} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"><X size={14} /> Clear filters</button>
        )}
      </div>

      {error ? (
        <ErrorBox message={error.message} onRetry={reload} />
      ) : loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <PromptCardSkeleton key={i} />)}
        </div>
      ) : data.items.length === 0 ? (
        <EmptyState title="No prompts match your search" text="Try different keywords or clear the filters." action={<button className="btn-ghost" onClick={clearAll}>Clear filters</button>} />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((p) => <PromptCard key={p._id} prompt={p} />)}
          </div>
          <Pagination page={data.page} pages={data.pages} onChange={(n) => { setPage(n); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        </>
      )}
    </div>
  );
}
