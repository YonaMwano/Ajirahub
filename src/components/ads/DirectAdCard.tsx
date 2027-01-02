import { DIRECT_AD_URL } from "@/lib/ads";

/**
 * Clearly labelled sponsored card for the Monetag Direct Link.
 * Deliberately NOT a popunder and never attached to any other click:
 * only this button opens the advertiser page, in a new tab.
 * Never place on job detail/apply pages, admin, login or checkout flows.
 */
export function DirectAdCard({ className = "" }: { className?: string }) {
  if (!DIRECT_AD_URL.startsWith("https://")) return null;
  return (
    <aside
      aria-label="Sponsored offers"
      className={`rounded-2xl border border-dashed border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5 ${className}`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
        Sponsored / Tangazo
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-md text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Sponsored offers from our advertising partner. Matangazo ya
          mdhamini wetu — si nafasi za kazi, na kuomba kazi AjiraHub ni
          bure kabisa.
        </p>
        <a
          href={DIRECT_AD_URL}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#FFC700] px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-[#e6b400]"
        >
          View offers / Tazama ofa
        </a>
      </div>
    </aside>
  );
}
