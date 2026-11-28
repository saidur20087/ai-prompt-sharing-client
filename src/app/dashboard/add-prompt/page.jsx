"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptForm from "@/components/dashboard/PromptForm";
import { PageHeader } from "@/components/ui/kit";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";

export default function AddPromptPage() {
  const router = useRouter();
  const { role, isPremium, profile, refresh } = useAuth();
  const [busy, setBusy] = useState(false);
  const [limitHit, setLimitHit] = useState(false);

  const atLimit = role === "user" && !isPremium && (profile?.totalPrompts ?? 0) >= 3;

  const submit = async (payload) => {
    setBusy(true);
    try {
      await api("/prompts", { method: "POST", auth: true, body: payload });
      notify.success("Prompt submitted. It will appear after admin approval.");
      refresh();
      router.push("/dashboard/my-prompts");
    } catch (err) {
      if (err.code === "LIMIT_REACHED") setLimitHit(true);
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Add a new prompt" subtitle="New prompts stay pending until an admin approves them." />
      {(atLimit || limitHit) ? (
        <div className="card p-8 text-center">
          <h2 className="text-lg font-black">Free limit reached</h2>
          <p className="mt-2 text-sm text-muted">Free users can add only 3 prompts. Upgrade to Premium to add unlimited prompts.</p>
          <Link href="/payment?returnTo=/dashboard/add-prompt" className="btn-primary mt-6">Upgrade to Premium</Link>
        </div>
      ) : (
        <PromptForm onSubmit={submit} busy={busy} />
      )}
    </div>
  );
}
