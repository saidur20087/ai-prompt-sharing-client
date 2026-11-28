"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User, BookOpen, Bookmark, MessageSquare, CirclePlus, LayoutDashboard,
  Users, CreditCard, CircleAlert, ChartColumn, Crown,
} from "lucide-react";
import { Avatar } from "@/components/ui/kit";

function menuFor(role) {
  const home = { name: role === "creator" ? "Creator Home" : "Overview", href: "/dashboard", icon: LayoutDashboard };
  const admin = [
    { name: "Analytics", href: "/dashboard/admin", icon: ChartColumn },
    { name: "All Users", href: "/dashboard/admin/users", icon: Users },
    { name: "All Prompts", href: "/dashboard/admin/prompts", icon: BookOpen },
    { name: "All Payments", href: "/dashboard/admin/payments", icon: CreditCard },
    { name: "Reported Prompts", href: "/dashboard/admin/reports", icon: CircleAlert },
  ];
  const own = [
    { name: "Add Prompt", href: "/dashboard/add-prompt", icon: CirclePlus },
    { name: "My Prompts", href: "/dashboard/my-prompts", icon: BookOpen },
    { name: "Saved Prompts", href: "/dashboard/saved", icon: Bookmark },
    { name: "My Reviews", href: "/dashboard/reviews", icon: MessageSquare },
    { name: "Profile", href: "/dashboard/profile", icon: User },
  ];
  if (role === "admin") return [{ title: "Admin", items: admin }, { title: "My account", items: own }];
  return [{ title: "Menu", items: [home, ...own] }];
}

export default function Sidebar({ user, role, onNavigate }) {
  const pathname = usePathname();
  const groups = menuFor(role);
  // exact match for "/dashboard" and "/dashboard/admin", prefix match for the rest
  const active = (href) => (href === "/dashboard" || href === "/dashboard/admin" ? pathname === href : pathname.startsWith(href));

  return (
    <div className="flex h-full flex-col gap-6 p-5">
      <div className="card flex items-center gap-3 p-4">
        <Avatar src={user?.image} name={user?.name} size={42} />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{user?.name}</p>
          <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-muted">
            {role} {user?.isPremium && <Crown size={11} className="text-amber-500" />}
          </p>
        </div>
      </div>

      <nav aria-label="Dashboard" className="space-y-5">
        {groups.map((g) => (
          <div key={g.title}>
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-muted">{g.title}</p>
            <div className="space-y-1">
              {g.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active(item.href)
                      ? "border border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                      : "border border-transparent text-muted hover:bg-surface-2 hover:text-fg"
                  }`}
                >
                  <item.icon size={18} /> {item.name}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}
