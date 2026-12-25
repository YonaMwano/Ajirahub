import Link from "next/link";
import {
  Check,
  MessageCircle,
  ShieldCheck,
  FileText,
  Star,
  ArrowRight,
} from "lucide-react";
import {
  formatTzs,
  whatsappLink,
  TRUST_LINES,
  type FunnelPackage,
} from "@/lib/funnel";

/** Prominent trust banner: applying is free, never pay for a job. */
export function TrustBanner() {
  return (
    <div className="rounded-2xl border border-[#00A651]/30 bg-[#00A651]/5 dark:bg-[#00A651]/10 p-5">
      <p className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
        <ShieldCheck className="h-5 w-5 text-[#00A651] shrink-0" />
        Kwanza, ukweli — first, the honest part
      </p>
      <ul className="mt-3 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
        {TRUST_LINES.map((line) => (
          <li key={line} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A651]" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One purchasable package with a WhatsApp order button. */
export function PackageCard({ pkg }: { pkg: FunnelPackage }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border bg-white dark:bg-[#141414] p-6 ${
        pkg.popular
          ? "border-[#00A651] shadow-md"
          : "border-[#E5E5E0] dark:border-[#2A2A2A]"
      }`}
    >
      {pkg.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-[#00A651] px-3 py-0.5 text-xs font-bold text-white">
          MOST POPULAR
        </span>
      )}
      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
        {pkg.name}
      </h3>
      <p className="mt-1 text-sm text-gray-500">{pkg.tagline}</p>
      <p className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
        {formatTzs(pkg.priceTzs)}
      </p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-gray-700 dark:text-gray-300">
        {pkg.includes.map((item) => (
          <li key={item} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A651]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <a
        href={whatsappLink(pkg.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1ebe57]"
      >
        <MessageCircle className="h-4 w-4" />
        Order on WhatsApp
      </a>
      <p className="mt-2 text-center text-xs text-gray-400">
        We confirm your package and payment details on WhatsApp before you pay.
      </p>
    </div>
  );
}

/** Homepage strip: CV service for seekers, featured jobs for employers. */
export function FunnelCtaStrip() {
  return (
    <section className="mb-8 grid gap-4 sm:grid-cols-2">
      <Link
        href="/cv-service"
        className="group rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5 transition hover:border-[#00A651]/50 hover:shadow-md"
      >
        <p className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
          <FileText className="h-5 w-5 text-[#00A651]" />
          CV yako iko tayari? — Professional CV help
        </p>
        <p className="mt-1.5 text-sm text-gray-500">
          Get a clean, professional CV (and cover letter) written for the job
          you want. Applying for jobs stays free — this is optional help.
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#00A651]">
          See CV packages
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </Link>
      <Link
        href="/for-employers"
        className="group rounded-2xl border border-[#FFC700]/60 bg-[#FFF9DB] dark:bg-[#2A2500] p-5 transition hover:shadow-md"
      >
        <p className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
          <Star className="h-5 w-5 fill-[#FFC700] text-[#FFC700]" />
          Hiring? Feature your job
        </p>
        <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">
          Pin your vacancy at the top of AjiraHub with a FEATURED badge and a
          Facebook post. Verified employers only.
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#00A651]">
          See employer packages
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </Link>
    </section>
  );
}

/** Small CV CTA for job detail pages. */
export function CvCtaCard() {
  return (
    <div className="mb-10 rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5">
      <p className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
        <FileText className="h-5 w-5 text-[#00A651] shrink-0" />
        Applying for this job? Make your CV stand out
      </p>
      <p className="mt-1.5 text-sm text-gray-500">
        Optional professional CV and cover-letter help from AjiraHub.
        Applying for this job is always free — never pay anyone for a job.
      </p>
      <Link
        href="/cv-service"
        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#00A651] hover:underline"
      >
        See CV packages
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
