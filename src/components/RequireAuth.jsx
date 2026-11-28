"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { PageLoader } from "@/components/ui/kit";
import { loginUrl } from "@/lib/utils";

/**
 * Private route guard.
 * - while the session + role are loading: spinner (NEVER redirect, so reload keeps you on the page)
 * - no user: go to login and come back afterwards
 * - wrong role: friendly "no access" screen
 */
export default function RequireAuth({ roles, children }) {
  const { user, role, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.replace(loginUrl(pathname));
  }, [loading, user, pathname, router]);

  if (loading || !user) return <PageLoader label="Checking your session..." />;

  if (roles && !roles.includes(role)) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center text-center">
        <span className="mb-4 rounded-2xl bg-rose-500/10 p-4 text-rose-500"><ShieldAlert size={32} /></span>
        <h1 className="text-xl font-black">You do not have access</h1>
        <p className="mt-2 text-sm text-muted">This area is only for {roles.join(" / ")} accounts.</p>
        <Link href="/dashboard" className="btn-primary mt-6">Back to dashboard</Link>
      </div>
    );
  }
  return children;
}
