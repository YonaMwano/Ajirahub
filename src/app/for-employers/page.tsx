import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { PackageCard } from "@/components/funnel/Funnel";
import { FEATURED_PACKAGES, formatTzs } from "@/lib/funnel";
import { Check, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "For Employers — Feature Your Job in Tanzania",
  description:
    "Feature your vacancy at the top of AjiraHub from TZS 15,000 for 7 days, with a FEATURED badge and a Facebook post. Verified employers only; job seekers never pay.",
  alternates: { canonical: "/for-employers" },
  openGraph: {
    title: "For Employers — Feature Your Job | AjiraHub",
    description:
      "Pin your vacancy at the top of AjiraHub from TZS 15,000. Verified employers only; job seekers never pay.",
    url: "/for-employers",
    type: "website",
    siteName: "AjiraHub",
  },
  twitter: {
    card: "summary",
    title: "For Employers — Feature Your Job | AjiraHub",
    description:
      "Pin your vacancy at the top of AjiraHub from TZS 15,000. Verified employers only.",
  },
};

const STEPS = [
  {
    title: "1. Send your job details on WhatsApp",
    text: "Tap a package below and send your company name, job title, location, deadline and how candidates should apply (official link or email).",
  },
  {
    title: "2. Verification",
    text: "We verify the company and the vacancy before anything is published. Listings that ask job seekers to pay are rejected.",
  },
  {
    title: "3. Confirm and pay",
    text: "We confirm the package, timing and payment details with you on WhatsApp. You only pay after that confirmation.",
  },
  {
    title: "4. Your job goes featured",
    text: "Your vacancy is pinned at the top of AjiraHub with a FEATURED badge for the full package period, and we share it in one Facebook post.",
  },
];

const FAQS = [
  {
    q: "Who can feature a job?",
    a: "Real employers and recruiters with a genuine vacancy. We verify the company and the role before publishing, and employers must not charge job seekers any fee at any stage.",
  },
  {
    q: "How do candidates apply?",
    a: "Through your own official route — your careers page link or application email. AjiraHub promotes the vacancy; applications go directly to you.",
  },
  {
    q: "Does featured guarantee applicants?",
    a: "No. Featured gives your vacancy top placement, a FEATURED badge and a Facebook post. The number and quality of applicants depend on the role, location and requirements.",
  },
  {
    q: "What do you need from us?",
    a: "Company name, job title, location, deadline, a short description and requirements, and your official application link or email. Send them on WhatsApp and we prepare the listing for your confirmation.",
  },
  {
    q: "Can a featured job be edited or extended?",
    a: "Yes — message us on WhatsApp. Small corrections are free during the featured period, and you can extend by buying another package.",
  },
];

export default function ForEmployersPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />

      <main className="mx-auto max-w-5xl px-4 pt-8">
        <section className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Hiring in Tanzania? Feature Your Job
          </h1>
          <p className="mt-2 max-w-2xl text-sm md:text-base text-gray-600 dark:text-gray-300">
            Wafikie waombaji kazi Tanzania. Pin your vacancy at the top of
            AjiraHub with a FEATURED badge and a Facebook post, from{" "}
            {formatTzs(FEATURED_PACKAGES[0].priceTzs)} for 7 days. Candidates
            apply through your official route.
          </p>
        </section>

        <div className="mb-10 rounded-2xl border border-[#00A651]/30 bg-[#00A651]/5 dark:bg-[#00A651]/10 p-5">
          <p className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
            <ShieldCheck className="h-5 w-5 text-[#00A651] shrink-0" />
            Verified employers only
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A651]" />
              <span>
                Every featured vacancy is verified before it is published.
              </span>
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A651]" />
              <span>
                Employers must not charge job seekers — no application fees,
                no interview fees, ever. Listings that do are rejected or
                removed.
              </span>
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A651]" />
              <span>
                Applying stays free for job seekers. Featured is a promotion
                service paid by the employer.
              </span>
            </li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">
            Featured packages — Vifurushi
          </h2>
          <div className="grid gap-6 pt-3 sm:grid-cols-2">
            {FEATURED_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">
            How it works — Jinsi inavyofanya kazi
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {STEPS.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5"
              >
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-4">
          <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">
            Questions — Maswali
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5"
              >
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {faq.q}
                </h3>
                <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
