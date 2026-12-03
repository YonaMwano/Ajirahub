import Link from "next/link";
import { Search, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b border-[#E5E5E0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Logo />

          <div className="hidden flex-1 max-w-xl md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search job, company, location..."
                className="w-full rounded-full border border-[#E5E5E0] bg-[#FAFAF8] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/post-job"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#00A651] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#008C44] transition"
            >
              Post a Job – 20,000 TZS
            </Link>
            <a
              href="https://wa.me/255700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
            Nafasi za Kazi Tanzania – Leo
          </h1>
          <p className="mt-3 text-gray-500">
            Jobs will appear here after you fetch them from the Admin panel.
          </p>
          <p className="mt-6 text-sm text-gray-400">
            Admin access: go to <code className="bg-gray-100 px-1.5 py-0.5 rounded">/admin</code>
          </p>
        </div>
      </main>
    </div>
  );
}
