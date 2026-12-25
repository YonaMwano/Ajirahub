import Link from "next/link";
import { BellRing, ArrowRight } from "lucide-react";

/**
 * Daily job-alerts CTA banner. Links to /alerts, where the WhatsApp /
 * Telegram join buttons live (driven by src/lib/alerts.ts config).
 */
export function AlertsCta({ className = "" }: { className?: string }) {
  return (
    <section
      className={`rounded-2xl border border-[#00A651]/30 bg-[#00A651]/5 dark:bg-[#00A651]/10 p-5 md:p-6 ${className}`}
      aria-label="Ajira za leo alerts"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00A651] text-white">
            <BellRing className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">
              Pata ajira za leo kwenye WhatsApp
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              Jiunge na WhatsApp Channel yetu — top Tanzania jobs and deadlines every morning, free. Usikose deadline tena.
            </p>
          </div>
        </div>
        <Link
          href="/alerts"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00A651] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#008f45]"
        >
          Jiunge bure — Join free
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
