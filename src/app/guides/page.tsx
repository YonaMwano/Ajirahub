import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { GUIDES, guideWordCount } from "@/lib/guides";
import { DirectAdCard } from "@/components/ads/DirectAdCard";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ajirahub.online";

export const metadata: Metadata = {
  title: "Career Guides for Tanzanian Job Seekers",
  description:
    "Free original career guides for Tanzania: how to write a CV and cover letter, apply for government, bank and NGO jobs, prepare for interviews and avoid job scams.",
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    locale: "en_TZ",
    url: `${siteUrl}/guides`,
    siteName: "AjiraHub",
    title: "Career Guides for Tanzanian Job Seekers | AjiraHub",
    description:
      "Free original career guides for Tanzania: CVs, cover letters, government, bank and NGO jobs, interviews and avoiding job scams.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "AjiraHub Career Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Guides for Tanzanian Job Seekers | AjiraHub",
    description: "Free original career guides for Tanzania job seekers.",
    images: ["/opengraph-image"],
  },
};

export default function GuidesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Career Guides", item: `${siteUrl}/guides` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <TopBar />
      <main className="mx-auto max-w-5xl px-4 py-10 pb-24 md:pb-10">
        <nav className="text-sm text-gray-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#00A651]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">Career Guides</span>
        </nav>
        <h1 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Career Guides for Tanzanian Job Seekers
        </h1>
        <p className="mt-4 max-w-3xl text-gray-600 dark:text-gray-300 leading-relaxed">
          Free, original guides written by AjiraHub to help you apply with
          confidence: CVs, cover letters, government, bank and NGO jobs,
          interviews, internships and avoiding job scams. Applying for jobs
          is always free — never pay anyone for a job.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Miongozo ya kazi kwa Kiswahili kwa ufupi ndani ya kila makala.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5"
            >
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                <Link href={`/guides/${guide.slug}`} className="hover:text-[#00A651]">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {guide.description}
              </p>
              <p className="mt-3 text-xs text-gray-400">
                {Math.max(1, Math.round(guideWordCount(guide) / 200))} min read · Published 25 December 2026
              </p>
              <Link
                href={`/guides/${guide.slug}`}
                className="mt-3 inline-block text-sm font-semibold text-[#00A651] hover:underline"
              >
                Read guide →
              </Link>
            </article>
          ))}
        </div>

        <DirectAdCard className="mt-10" />

        <section className="mt-10 rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Ready to apply?
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Browse fresh vacancies, get help polishing your CV, or reach job
            seekers as an employer.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
            <Link href="/" className="rounded-full bg-[#00A651] px-4 py-2 text-white hover:bg-[#008f45]">
              Browse jobs
            </Link>
            <Link href="/cv-service" className="rounded-full border border-[#00A651] px-4 py-2 text-[#00A651] hover:bg-[#00A651]/10">
              CV Service
            </Link>
            <Link href="/for-employers" className="rounded-full border border-[#E5E5E0] dark:border-[#2A2A2A] px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-[#00A651]">
              For Employers
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
