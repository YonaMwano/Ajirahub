"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Download,
  Star,
  Building2,
  Settings,
  LogOut,
  Circle,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const menu = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/jobs", label: "All Jobs", icon: Briefcase },
  { href: "/admin/fetch-jobs", label: "Fetch Jobs", icon: Download },
  { href: "/admin/featured", label: "Featured Jobs", icon: Star },
  { href: "/admin/companies", label: "Companies", icon: Building2 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

interface AdminSidebarProps {
  adminName: string;
}

export function AdminSidebar({ adminName }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-[#0A0A0A] text-white">
      <div className="flex h-16 items-center px-5 border-b border-white/10">
        <Logo admin className="text-white" />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menu.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-[#00A651] text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00A651] text-sm font-bold">
            {adminName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{adminName}</p>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Circle className="h-2 w-2 fill-[#00A651] text-[#00A651]" />
              Online
            </div>
          </div>
          <form action="/admin/api/logout" method="POST">
            <button
              type="submit"
              className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white transition"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
