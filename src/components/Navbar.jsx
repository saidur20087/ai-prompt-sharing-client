"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon, ArrowRight, LogOut, Terminal, Menu, X } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Avatar } from "@/components/ui/kit";
import { notify } from "@/lib/notify";

const subscribe = () => () => {};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  const links = [
    { name: "Home", href: "/" },
    { name: "All Prompts", href: "/all-prompts" },
    ...(user ? [{ name: "Dashboard", href: "/dashboard" }] : []),
  ];
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    notify.success("Logged out successfully");
    router.push("/");
  };

  const linkCls = (href) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition ${
      isActive(href) ? "bg-bg text-accent shadow-sm" : "text-muted hover:text-fg"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-2 text-white shadow-md shadow-purple-600/20">
            <Terminal size={20} strokeWidth={2.5} />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Prompt<span className="text-brand-gradient">Craft</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-xl border border-line bg-surface p-1.5 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkCls(l.href)}>{l.name}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-xl border border-line bg-surface p-2.5 transition hover:bg-surface-2"
            aria-label="Toggle theme"
          >
            {mounted ? (theme === "dark" ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />) : <span className="block h-[18px] w-[18px]" />}
          </button>

          <div className="hidden items-center gap-2 md:flex">
            {loading ? null : user ? (
              <>
                <Link href="/dashboard/profile" aria-label="My profile"><Avatar src={user.image} name={user.name} size={40} /></Link>
                <button onClick={handleLogout} className="btn-danger">
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="btn-ghost">Login</Link>
                <Link href="/auth/signup" className="btn-primary">Register <ArrowRight size={16} /></Link>
              </>
            )}
          </div>

          <button className="rounded-xl border border-line bg-surface p-2.5 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkCls(l.href)}>{l.name}</Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {loading ? null : user ? (
              <button onClick={handleLogout} className="btn-danger"><LogOut size={15} /> Logout</button>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setOpen(false)} className="btn-ghost">Login</Link>
                <Link href="/auth/signup" onClick={() => setOpen(false)} className="btn-primary">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
