"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { safePath } from "@/lib/utils";
import AuthField from "@/components/ui/AuthField";
import { Spinner, PageLoader } from "@/components/ui/kit";

function LoginForm() {
  const router = useRouter();
  const redirect = safePath(useSearchParams().get("redirect"), "/dashboard");
  const { user, loading: authLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [error, setError] = useState("");

  // already logged in: go where we were headed
  useEffect(() => {
    if (!authLoading && user) router.replace(redirect);
  }, [authLoading, user, redirect, router]);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const { error: err } = await authClient.signIn.email({ email, password });
    setBusy(false);
    if (err) {
      const msg = err.message || "Login failed";
      setError(msg);
      notify.error(msg);
      return;
    }
    notify.success("Login successful!");
    router.replace(redirect);
  };

  const handleGoogle = async () => {
    setGoogleBusy(true);
    const { error: err } = await authClient.signIn.social({ provider: "google", callbackURL: redirect });
    if (err) {
      setGoogleBusy(false);
      notify.error(err.message || "Google login failed");
    }
  };

  if (authLoading || user) return <PageLoader />;

  return (
    <div className="relative flex min-h-[calc(100vh-4.25rem)] items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl" aria-hidden="true" />

      <div className="card relative z-10 w-full max-w-md p-6 shadow-xl sm:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-black tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted">Login to continue to PromptCraft</p>
        </div>

        <button onClick={handleGoogle} disabled={googleBusy} className="btn-ghost w-full bg-bg py-3">
          {googleBusy ? <Spinner size={18} /> : <FaGoogle size={18} className="text-red-500" />}
          {googleBusy ? "Redirecting..." : "Continue with Google"}
        </button>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-line" /><span className="text-xs text-muted">or email</span><span className="h-px flex-1 bg-line" />
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <AuthField id="email" icon={<Mail size={17} />} label="Email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
          <AuthField id="password" icon={<Lock size={17} />} label="Password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          {error && <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full py-3">
            {busy ? <Spinner size={18} className="text-white" /> : <>Sign In <ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Don&apos;t have an account?{" "}
          <Link href={`/auth/signup?redirect=${encodeURIComponent(redirect)}`} className="font-bold text-accent hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <LoginForm />
    </Suspense>
  );
}
