import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { BellRing, CalendarClock, ShieldCheck, MessageCircle, Send } from "lucide-react";
import {
  WHATSAPP_CHANNEL_URL,
  TELEGRAM_CHANNEL_URL,
  alertsConfigured,
} from "@/lib/alerts";

export const metadata: Metadata = {
  title: "Pata Ajira za Leo Kila Siku — WhatsApp Job Alerts Tanzania",
  description:
    "Jiunge na WhatsApp Channel ya AjiraHub upate ajira mpya za Tanzania kila asubuhi bure: kazi bora za leo, deadlines na jinsi ya kuomba. Free daily Tanzania job alerts on WhatsApp. Never pay anyone to apply.",
  alternates: { canonical: "/alerts" },
  openGraph: {
    title: "Pata Ajira za Leo Kila Siku | AjiraHub WhatsApp Alerts",
    description:
      "Free daily Tanzania job alerts on WhatsApp — top jobs, deadlines and how to apply, every morning. Jiunge bure.",
    url: "/alerts",
    type: "website",
    siteName: "AjiraHub",
  },
  twitter: {
    card: "summary",
    title: "Pata Ajira za Leo Kila Siku | AjiraHub",
    description:
      "Free daily Tanzania job alerts on WhatsApp. Top jobs and deadlines every morning — jiunge bure.",
  },
};

const FAQS = [
  {
    q: "Je, ni bure kujiunga? Is it free to join?",
    a: "Ndiyo, ni bure kabisa. Yes — joining the AjiraHub WhatsApp Channel is completely free, and applying for jobs is always free. Never pay anyone for a job, an interview, or a promise of employment.",
  },
  {
    q: "Nitapata nini kila siku? What do I get every day?",
    a: "Kila asubuhi tunatuma ajira bora za leo Tanzania: jina la kazi, kampuni, mahali, deadline, na link ya maelezo na jinsi ya kuomba kwenye ajirahub.online. Every morning you get the top new Tanzania jobs with deadlines and how-to-apply links.",
  },
  {
    q: "Nitaona namba yangu? Will others see my number?",
    a: "Hapana. Kwenye WhatsApp Channel, wafuasi hawaonani namba za simu. No — on a WhatsApp Channel, followers cannot see each other's phone numbers, and only AjiraHub can post.",
  },
  {
    q: "Naweza kujitoa? Can I leave anytime?",
    a: "Ndiyo, unaweza kujitoa wakati wowote kwa kubonyeza Unfollow kwenye channel. Yes, you can unfollow at any time — no questions, no cost.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function AlertsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="mx-auto max-w-3xl px-4 pt-8">
        <section className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white">
            <MessageCircle className="h-7 w-7" />
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Pata Ajira za Leo Kila Siku
          </h1>
          <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">
            Jiunge na <strong>WhatsApp Channel ya AjiraHub</strong> upate ajira
            mpya za Tanzania kila asubuhi — bure kabisa.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Free daily Tanzania job alerts on WhatsApp — top jobs, deadlines
            and how to apply, every morning.
          </p>
        </section>

        <section className="mb-10 rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-6 text-center">
          {alertsConfigured.whatsapp ? (
            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-bold text-white hover:bg-[#1fb857] sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              Jiunge WhatsApp Channel — Bure
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-gray-300 dark:bg-gray-700 px-6 py-3.5 text-base font-bold text-gray-500 dark:text-gray-400 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Channel — Inakuja hivi karibuni
              </button>
              <p className="mt-3 text-sm text-gray-500">
                Coming soon — tunaiandaa sasa hivi. Wakati huo, angalia{" "}
                <Link href="/ajira-za-leo" className="font-medium text-[#00A651] hover:underline">
                  ajira za leo hapa
                </Link>
                .
              </p>
            </>
          )}

          <div className="mt-5 border-t border-[#E5E5E0] dark:border-[#2A2A2A] pt-4">
            {alertsConfigured.telegram ? (
              <a
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0088cc] hover:underline"
              >
                <Send className="h-4 w-4" />
                Au jiunge Telegram — or join on Telegram
              </a>
            ) : (
              <p className="text-sm text-gray-400">
                Telegram pia inakuja baadaye — Telegram coming later.
              </p>
            )}
          </div>
        </section>

        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5">
            <BellRing className="mb-2 h-6 w-6 text-[#00A651]" />
            <h2 className="font-bold text-gray-900 dark:text-white">
              Ajira bora za leo
            </h2>
            <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">
              Kazi mpya za benki, NGO, serikali, afya na zaidi — zimehakikiwa,
              na link ya kuomba.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5">
            <CalendarClock className="mb-2 h-6 w-6 text-[#00A651]" />
            <h2 className="font-bold text-gray-900 dark:text-white">
              Deadlines wazi
            </h2>
            <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">
              Kila kazi ina tarehe ya mwisho kuomba, ili usikose nafasi
              inayokufaa.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5">
            <ShieldCheck className="mb-2 h-6 w-6 text-[#00A651]" />
            <h2 className="font-bold text-gray-900 dark:text-white">
              Usilipe kuomba kazi
            </h2>
            <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">
              Kuomba kazi ni bure kila wakati. Never pay anyone to apply —
              AjiraHub never charges job seekers.
            </p>
          </div>
        </section>

        <section className="mb-4">
          <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">
            Maswali — Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5"
              >
                <h3 className="font-bold text-gray-900 dark:text-white">{faq.q}</h3>
                <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-gray-500">
            Wakati unasubiri:{" "}
            <Link href="/ajira-za-leo" className="font-medium text-[#00A651] hover:underline">
              Ajira za Leo
            </Link>{" "}
            ·{" "}
            <Link href="/closing-soon" className="font-medium text-[#00A651] hover:underline">
              Closing Soon
            </Link>{" "}
            ·{" "}
            <Link href="/guides/how-to-avoid-job-scams-in-tanzania" className="font-medium text-[#00A651] hover:underline">
              Epuka matapeli wa kazi
            </Link>
          </p>
        </section>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
