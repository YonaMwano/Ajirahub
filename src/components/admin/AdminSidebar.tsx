"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Briefcase,
  Download,
  Star,
  Building2,
  Settings,
  LogOut,
  Circle,
  Menu,
  X,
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

export function AdminSidebar({ adminName }: { adminName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  async function logout() {
    await fetch("/admin/api/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  const nav = (
    <>
      <div className="flex h-14 sm:h-16 items-center justify-between px-4 sm:px-5 border-b border-white/10">
        <Logo admin className="text-white" />
        <button
          type="button"
          className="lg:hidden rounded-lg p-2 text-gray-300 hover:bg-white/10"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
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
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Circle className="h-2 w-2 fill-[#00A651] text-[#00A651]" />
          <span className="truncate">{adminName}</span>
        </div>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 flex h-14 items-center gap-3 border-b border-gray-200 bg-white px-4 text-gray-900">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg p-2 -ml-2 text-gray-700 hover:bg-gray-100"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="font-bold text-gray-900">AjiraHub Admin</span>
      </div>

      {/* Overlay */}
      {open && (
        <button
          type="button"
          className="lg:hidden fixed inset-0 z-40 bg-black/50"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer (mobile) + fixed sidebar (desktop) */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-screen w-72 max-w-[85vw] flex-col bg-[#0A0A0A] text-white transition-transform duration-200 lg:w-64 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {nav}
      </aside>
    </>
  );
}
