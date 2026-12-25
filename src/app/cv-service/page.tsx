import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { PackageCard, TrustBanner } from "@/components/funnel/Funnel";
import { CV_PACKAGES, formatTzs } from "@/lib/funnel";

export const metadata: Metadata = {
  title: "CV Writing Service Tanzania — Professional CV & Cover Letter",
  description:
    "Professional CV writing and cover letters in Tanzania from TZS 10,000. Order on WhatsApp, delivered as PDF usually within 24 hours. Applying for jobs on AjiraHub is always free.",
  alternates: { canonical: "/cv-service" },
  openGraph: {
    title: "CV Writing Service Tanzania | AjiraHub",
    description:
      "Professional CV and cover-letter help from TZS 10,000, ordered on WhatsApp. Applying for jobs is always free.",
    url: "/cv-service",
    type: "website",
    siteName: "AjiraHub",
  },
  twitter: {
    card: "summary",
    title: "CV Writing Service Tanzania | AjiraHub",
    description:
      "Professional CV and cover-letter help from TZS 10,000. Applying for jobs is always free.",
  },
};

const STEPS = [
  {
    title: "1. Order on WhatsApp",
    text: "Tap a package below. WhatsApp opens with your order message ready — just add your name and the job you are targeting.",
  },
  {
    title: "2. Confirm and send your details",
    text: "We confirm the package with you, then you send your old CV or your details (education, experience, skills) on WhatsApp.",
  },
  {
    title: "3. Pay",
    text: "We confirm the payment details with you on WhatsApp first. Only pay after that confirmation — and never pay anyone for a job itself.",
  },
  {
    title: "4. Receive your PDF",
    text: "Your finished CV (and cover letter, if ordered) is delivered as a PDF on WhatsApp or email, usually within 24 hours after payment and details received.",
  },
];

const FAQS = [
  {
    q: "Do I have to buy a CV to apply for jobs on AjiraHub?",
    a: "No. Applying for jobs on AjiraHub is always free, and you can apply with your own CV. This service is optional help if you want a stronger document.",
  },
  {
    q: "Will this guarantee me a job or an interview?",
    a: "No, and be careful of anyone who promises that. A professional CV presents you well and can improve your chances of being shortlisted, but employers make the decision.",
  },
  {
    q: "How long does it take?",
    a: "Usually within 24 hours after payment and details received. If we need more time, we tell you on WhatsApp before you pay.",
  },
  {
    q: "I don't have an old CV. Can you still help?",
    a: "Yes. Send us your details on WhatsApp — name, education, work experience, skills and the job you want — and we build the CV from that.",
  },
  {
    q: "What language is the CV in?",
    a: "CVs are written in English, which most employers in Tanzania ask for. You can chat with us in English or Swahili on WhatsApp — tunaongea Kiswahili pia.",
  },
  {
    q: "What if something in the CV is wrong?",
    a: "Every package includes one free correction round after delivery. Tell us what to fix and we update the PDF.",
  },
];

export default function CvServicePage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />

      <main className="mx-auto max-w-5xl px-4 pt-8">
        <section className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Professional CV Writing in Tanzania
          </h1>
          <p className="mt-2 max-w-2xl text-sm md:text-base text-gray-600 dark:text-gray-300">
            CV yako, imeandaliwa vizuri. A clear, professional CV — and a
            cover letter written for the exact job you want — from{" "}
            {formatTzs(CV_PACKAGES[0].priceTzs)}. Order on WhatsApp, receive
            your PDF usually within 24 hours after payment and details
            received.
          </p>
        </section>

        <div className="mb-10">
          <TrustBanner />
        </div>

        <section className="mb-12">
          <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">
            Packages — Vifurushi
          </h2>
          <div className="grid gap-6 pt-3 sm:grid-cols-2">
            {CV_PACKAGES.map((pkg) => (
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
          <p className="mt-4 text-sm text-gray-500">
            What we need from you: your old CV if you have one, or your
            education, work experience and skills — plus the job advert you
            are targeting, so we can match your documents to it.
          </p>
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
