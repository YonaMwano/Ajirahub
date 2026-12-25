"use client";

import Link from "next/link";
import { Search, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { WHATSAPP } from "@/lib/funnel";

function TopBarInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (query.trim()) {
      params.set("q", query.trim());
    } else {
      params.delete("q");
    }
    router.push(`/?${params.toString()}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E0] dark:border-[#2A2A2A] bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Logo />

        <form onSubmit={handleSearch} className="hidden flex-1 max-w-xl md:block">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search job, company, location..."
              className="w-full rounded-full border border-[#E5E5E0] bg-[#FAFAF8] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-white"
            />
          </div>
        </form>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
          <Link href="/guides" className="text-gray-700 dark:text-gray-200 hover:text-[#00A651] transition">
            Guides
          </Link>
          <Link href="/cv-service" className="text-gray-700 dark:text-gray-200 hover:text-[#00A651] transition">
            CV Service
          </Link>
          <Link href="/for-employers" className="text-gray-700 dark:text-gray-200 hover:text-[#00A651] transition">
            For Employers
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1ebe57] transition"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex sm:hidden h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] hover:bg-[#25D366]/25 transition"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
      </div>
      <form onSubmit={handleSearch} className="px-4 pb-3 md:hidden">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search job, company, location..."
            aria-label="Search jobs"
            className="w-full rounded-full border border-[#E5E5E0] bg-[#FAFAF8] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-white"
          />
        </div>
      </form>
    </header>
  );
}

function TopBarFallback() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E0] dark:border-[#2A2A2A] bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Logo />
        <div className="hidden flex-1 max-w-xl md:block">
          <div className="h-10 rounded-full bg-gray-100 dark:bg-[#141414]" />
        </div>
        <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-[#141414]" />
      </div>
    </header>
  );
}

export function TopBar() {
  return (
    <Suspense fallback={<TopBarFallback />}>
      <TopBarInner />
    </Suspense>
  );
}
