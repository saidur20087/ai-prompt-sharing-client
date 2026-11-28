"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleCheck, CircleX } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { safePath } from "@/lib/utils";
import { PageLoader } from "@/components/ui/kit";

// React strict mode runs effects twice in dev. Share one request per Stripe session.
const inflight = new Map();

function Confirm() {
  const router = useRouter();
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const returnTo = safePath(params.get("returnTo"), "/dashboard");
  const { refresh } = useAuth();

  const { data, error, loading } = useAsync(async () => {
    if (!sessionId) throw new Error("Missing payment session");
    if (!inflight.has(sessionId)) {
      inflight.set(
        sessionId,
        (async () => {
          // the server asks Stripe if it was really paid, saves the transaction and sets Premium
          const result = await api("/payments/confirm", { method: "POST", auth: true, body: { sessionId } });
          refresh();
          notify.success("Payment successful. You are now Premium!");
          import("canvas-confetti").then((m) => m.default({ particleCount: 120, spread: 80, origin: { y: 0.6 } }));
          setTimeout(() => router.replace(returnTo), 3000);
          return result;
        })()
      );
    }
    return inflight.get(sessionId);
  }, [sessionId]);

  if (loading) return <PageLoader label="Confirming your payment with Stripe..." />;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.25rem)] max-w-md flex-col items-center justify-center px-4 text-center">
      {error ? (
        <>
          <span className="mb-4 rounded-2xl bg-rose-500/10 p-4 text-rose-500"><CircleX size={36} /></span>
          <h1 className="text-2xl font-black">Payment not confirmed</h1>
          <p className="mt-2 text-sm text-muted">{error.message}</p>
          <Link href="/payment" className="btn-primary mt-6">Try again</Link>
        </>
      ) : (
        <>
          <span className="mb-4 rounded-2xl bg-emerald-500/10 p-4 text-emerald-500"><CircleCheck size={36} /></span>
          <h1 className="text-2xl font-black">Payment successful!</h1>
          <p className="mt-2 text-sm text-muted">Premium is active. Taking you back in a moment...</p>
          {data?.transactionId && <p className="mt-3 break-all font-mono text-xs text-muted">Transaction: {data.transactionId}</p>}
          <Link href={returnTo} className="btn-primary mt-6">Continue now</Link>
        </>
      )}
    </div>
  );
}

export default function SuccessClient() {
  return (
    <RequireAuth>
      <Confirm />
    </RequireAuth>
  );
}
