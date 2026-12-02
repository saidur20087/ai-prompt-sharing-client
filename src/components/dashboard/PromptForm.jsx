"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import { CATEGORIES, AI_TOOLS, DIFFICULTIES } from "@/lib/constants";
import { uploadImage } from "@/lib/upload";
import { notify } from "@/lib/notify";
import { Spinner } from "@/components/ui/kit";

const EMPTY = {
  title: "", description: "", promptContent: "", usageInstructions: "",
  category: CATEGORIES[0], aiTool: AI_TOOLS[0], tags: "", difficulty: "Beginner",
  visibility: "public", thumbnail: "",
};

function Field({ label, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
    </div>
  );
}

// shared by Add Prompt and Update Prompt
export default function PromptForm({ initial, onSubmit, submitLabel = "Submit for review", busy }) {
  const [f, setF] = useState(initial ? { ...EMPTY, ...initial, tags: (initial.tags || []).join(", ") } : EMPTY);
  const [uploading, setUploading] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setF((s) => ({ ...s, thumbnail: url }));
      notify.success("Thumbnail uploaded");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = (e) => {
  e.preventDefault();

  const normalizedTags = Array.isArray(f?.tags)
    ? f.tags.map((t) => String(t).trim()).filter(Boolean)
    : typeof f?.tags === "string"
      ? f.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [];

  onSubmit({
    ...f,
    tags: normalizedTags,
  });
};

  return (
    <form onSubmit={submit} className="card space-y-5 p-5 sm:p-8">
      <Field label="Prompt title" id="title">
        <input id="title" className="input" required minLength={3} maxLength={120} value={f.title} onChange={set("title")} placeholder="e.g. Blog Post Outline Architect" />
      </Field>
      <Field label="Prompt description" id="description">
        <textarea id="description" className="input min-h-20" required minLength={10} maxLength={600} value={f.description} onChange={set("description")} placeholder="What does this prompt do?" />
      </Field>
      <Field label="Prompt content" id="content">
        <textarea id="content" className="input min-h-40 font-mono text-xs" required minLength={10} maxLength={8000} value={f.promptContent} onChange={set("promptContent")} placeholder="The full prompt people will copy..." />
      </Field>
      <Field label="Usage instructions (optional)" id="usage">
        <textarea id="usage" className="input min-h-20" maxLength={1000} value={f.usageInstructions} onChange={set("usageInstructions")} placeholder="Tips on how to get the best result" />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category" id="category">
          <select id="category" className="input" value={f.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
        <Field label="AI tool" id="tool">
          <select id="tool" className="input" value={f.aiTool} onChange={set("aiTool")}>{AI_TOOLS.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
        <Field label="Difficulty level" id="difficulty">
          <select id="difficulty" className="input" value={f.difficulty} onChange={set("difficulty")}>{DIFFICULTIES.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
        <Field label="Visibility" id="visibility">
          <select id="visibility" className="input" value={f.visibility} onChange={set("visibility")}>
            <option value="public">Public (everyone)</option>
            <option value="private">Private (Premium only)</option>
          </select>
        </Field>
      </div>

      <Field label="Tags (comma separated)" id="tags">
        <input id="tags" className="input" value={f.tags} onChange={set("tags")} placeholder="seo, blogging, writing" />
      </Field>

      <div>
        <span className="label">Thumbnail image</span>
        {f.thumbnail ? (
          <div className="relative inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.thumbnail} alt="Thumbnail preview" className="h-32 w-56 rounded-xl border border-line object-cover" />
            <button type="button" onClick={() => setF((s) => ({ ...s, thumbnail: "" }))} className="absolute -right-2 -top-2 rounded-full bg-rose-600 p-1 text-white" aria-label="Remove thumbnail"><X size={14} /></button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line px-6 py-8 text-sm text-muted transition hover:border-indigo-500/50">
            {uploading ? <Spinner /> : <Upload size={22} />}
            {uploading ? "Uploading..." : "Click to upload an image (max 5MB)"}
            <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={uploading} />
          </label>
        )}
      </div>

      <div className="flex justify-end border-t border-line pt-5">
        <button type="submit" className="btn-primary px-8" disabled={busy || uploading}>
          {busy && <Spinner size={16} className="text-white" />} {submitLabel}
        </button>
      </div>
    </form>
  );
}
