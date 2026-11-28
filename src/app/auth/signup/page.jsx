"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { User, Mail, Link2, Lock, ArrowRight } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { safePath } from "@/lib/utils";
import AuthField from "@/components/ui/AuthField";
import { Spinner, PageLoader } from "@/components/ui/kit";

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (f.photoUrl && !/^https?:\/\/.+/i.test(f.photoUrl)) e.photoUrl = "Photo URL must start with http(s)://";
  if (f.password.length < 6) e.password = "At least 6 characters";
  else if (!/[A-Z]/.test(f.password)) e.password = "Add at least one uppercase letter";
  else if (!/[a-z]/.test(f.password)) e.password = "Add at least one lowercase letter";
  return e;
}

function SignupForm() {
  const router = useRouter();
  const redirect = safePath(useSearchParams().get("redirect"), "/dashboard");
  const { user, loading: authLoading } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", photoUrl: "", password: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    if (!authLoading && user) router.replace(redirect);
  }, [authLoading, user, redirect, router]);

  const handleRegister = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    // role is not sent: every new account (email or Google) starts as "user"
    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email,
      password: form.password,
      image: form.photoUrl || undefined,
    });
    setBusy(false);
    if (error) {
      notify.error(error.message || "Registration failed");
      return;
    }
    notify.success("Account created. Welcome to PromptCraft!");
    router.replace(redirect);
  };

  const handleGoogle = async () => {
    setGoogleBusy(true);
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: redirect });
    if (error) {
      setGoogleBusy(false);
      notify.error(error.message || "Google sign up failed");
    }
  };

  if (authLoading || user) return <PageLoader />;

  return (
    <div className="relative flex min-h-[calc(100vh-4.25rem)] items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute right-1/4 top-1/4 h-72 w-72 rounded-full bg-purple-500/15 blur-3xl" aria-hidden="true" />
      <div className="card relative z-10 w-full max-w-lg p-6 shadow-xl sm:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-black tracking-tight">Create your account</h1>
          <p className="mt-2 text-sm text-muted">Join PromptCraft and start sharing prompts</p>
        </div>

        <button onClick={handleGoogle} disabled={googleBusy} className="btn-ghost w-full bg-bg py-3">
          {googleBusy ? <Spinner size={18} /> : <FaGoogle size={18} className="text-red-500" />}
          {googleBusy ? "Redirecting..." : "Continue with Google"}
        </button>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-line" /><span className="text-xs text-muted">or email</span><span className="h-px flex-1 bg-line" />
        </div>

        <form onSubmit={handleRegister} className="space-y-4" noValidate>
          <AuthField id="name" icon={<User size={17} />} label="Full name" required autoComplete="name" value={form.name} onChange={set("name")} placeholder="John Doe" error={errors.name} />
          <AuthField id="email" icon={<Mail size={17} />} label="Email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} placeholder="name@example.com" />
          <AuthField id="photo" icon={<Link2 size={17} />} label="Photo URL (optional)" type="url" value={form.photoUrl} onChange={set("photoUrl")} placeholder="https://..." error={errors.photoUrl} />
          <AuthField id="password" icon={<Lock size={17} />} label="Password" type="password" required autoComplete="new-password" value={form.password} onChange={set("password")} placeholder="Min 6 chars, upper + lower case" error={errors.password} />
          <button type="submit" disabled={busy} className="btn-primary w-full py-3">
            {busy ? <Spinner size={18} className="text-white" /> : <>Create account <ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href={`/auth/login?redirect=${encodeURIComponent(redirect)}`} className="font-bold text-accent hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <SignupForm />
    </Suspense>
  );
}
