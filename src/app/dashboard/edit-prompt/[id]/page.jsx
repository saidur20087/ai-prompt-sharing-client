"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import PromptForm from "@/components/dashboard/PromptForm";
import { PageHeader, PageLoader, ErrorBox } from "@/components/ui/kit";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";

export default function EditPromptPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data, loading, error } = useAsync(() => api(`/prompts/${id}`, { auth: true }), [id]);
  const [busy, setBusy] = useState(false);

  if (loading) return <PageLoader />;
  if (error) return <ErrorBox message={error.message} />;
  if (!data.isOwner) return <ErrorBox message="You can only edit your own prompts." />;

  const submit = async (payload) => {
    setBusy(true);
    try {
      await api(`/prompts/${id}`, { method: "PUT", auth: true, body: payload });
      notify.success("Prompt updated. It will be reviewed again.");
      router.push("/dashboard/my-prompts");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Update prompt" subtitle="After you save, the prompt goes back to pending for admin review." />
      <PromptForm initial={data} onSubmit={submit} busy={busy} submitLabel="Save changes" />
    </div>
  );
}
