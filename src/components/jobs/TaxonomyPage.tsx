import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { JobCard } from "@/components/jobs/JobCard";
import { FunnelCtaStrip } from "@/components/funnel/Funnel";
import { AlertsCta } from "@/components/alerts/AlertsCta";
import { fetchOpenJobs } from "@/lib/open-jobs";
import {
  categoryCounts,
  categoryEntryBySlug,
  categoryEntryForValue,
  jobsInCategory,
  jobsInLocation,
  locationCounts,
  locationEntryBySlug,
  type TaxonomyEntry,
} from "@/lib/taxonomy";
import type { Job } from "@/types";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ajirahub.online";

export type TaxonomyKind = "category" | "location";

interface Resolved {
  entry: TaxonomyEntry;
  jobs: Job[];
  allJobs: Job[];
}

/**
 * Resolve a /category/[slug] or /location/[slug] request.
 * Known taxonomy (even with zero open jobs) and values derived from actual
 * open jobs resolve; anything else returns null (-> 404).
 */
async function resolve(kind: TaxonomyKind, slug: string): Promise<Resolved | null> {
  const allJobs = await fetchOpenJobs();
  if (kind === "category") {
    const jobs = jobsInCategory(allJobs, slug);
    const entry =
      categoryEntryBySlug(slug) ||
      (jobs.length > 0 ? categoryEntryForValue(jobs[0].category) : null);
    return entry ? { entry, jobs, allJobs } : null;
  }
  const entry = locationEntryBySlug(slug);
  if (!entry) return null;
  return { entry, jobs: jobsInLocation(allJobs, entry.slug), allJobs };
}

function heading(kind: TaxonomyKind, entry: TaxonomyEntry): string {
  return kind === "category"
    ? `${entry.name} Jobs in Tanzania`
    : `Jobs in ${entry.name}, Tanzania`;
}

export async function taxonomyMetadata(
  kind: TaxonomyKind,
  slug: string
): Promise<Metadata> {
  const resolved = await resolve(kind, slug);
  if (!resolved) {
    return { title: "Page not found", robots: { index: false, follow: true } };
  }
  const { entry, jobs } = resolved;
  const title = heading(kind, entry);
  const count = jobs.length;
  const description =
    count > 0
      ? `${count} open ${kind === "category" ? `${entry.name.toLowerCase()} ` : ""}job${count === 1 ? "" : "s"}${kind === "location" ? ` in ${entry.name}` : " in Tanzania"} on AjiraHub, updated daily with deadlines and official apply links. Applying is always free — never pay anyone for a job.`
      : `No open ${kind === "category" ? `${entry.name.toLowerCase()} ` : ""}jobs${kind === "location" ? ` in ${entry.name}` : " in Tanzania"} on AjiraHub right now. Browse all current Tanzania vacancies — applying is always free.`;
  const path = `/${kind}/${entry.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // Known taxonomy with no open jobs stays reachable but out of the index.
    ...(count === 0 ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${title} | AjiraHub`,
      description,
      url: `${siteUrl}${path}`,
      type: "website",
      siteName: "AjiraHub",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "AjiraHub – Nafasi za Kazi Tanzania",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | AjiraHub`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export async function TaxonomyPage({
  kind,
  slug,
}: {
  kind: TaxonomyKind;
  slug: string;
}) {
  const resolved = await resolve(kind, slug);
  if (!resolved) notFound();
  const { entry, jobs, allJobs } = resolved;
  const title = heading(kind, entry);
  const path = `/${kind}/${entry.slug}`;

  const relatedCategories = categoryCounts(allJobs)
    .filter((c) => !(kind === "category" && c.entry.slug === entry.slug))
    .slice(0, 8);
  const relatedLocations = locationCounts(allJobs)
    .filter((l) => !(kind === "location" && l.entry.slug === entry.slug))
    .slice(0, 8);

  const faqs =
    kind === "category" && entry.slug === "it"
      ? [
          {
            q: "Where can I find IT jobs in Tanzania?",
            a: "This page lists the IT vacancies currently open on AjiraHub, updated daily: software development, systems and network support, data, cybersecurity and ICT officer roles, mostly in Dar es Salaam with Dodoma, Arusha, Mwanza and remote positions. Each listing shows the deadline and the official way to apply.",
          },
          {
            q: "Ajira za IT Tanzania zinahitaji sifa gani?",
            a: "Waajiri wengi huhitaji diploma au shahada ya sayansi ya kompyuta, TEHAMA au fani inayohusiana, pamoja na ujuzi wa vitendo wa zana zilizotajwa kwenye tangazo. Vyeti vya kitaaluma na mifano ya kazi ulizofanya huongeza nafasi yako.",
          },
          {
            q: "How do I apply for IT jobs in Tanzania?",
            a: "Open the vacancy below and apply through the official employer link or email on that listing before its deadline. Tailor your CV to the exact tools named in the advert. Applying is always free, never pay anyone for a job or an interview.",
          },
        ]
      : [
          {
            q: `How do I apply for ${title.toLowerCase()}?`,
            a: "Open the vacancy you want below and apply through the official employer link or email shown on that listing, before its deadline. Applying is always free, never pay anyone for a job or an interview.",
          },
          {
            q: "How often are new jobs added?",
            a: "New verified vacancies are added daily and expired jobs drop off automatically, so the jobs on this page are the ones you can still apply for.",
          },
        ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Jobs",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: `${siteUrl}${path}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      numberOfItems: jobs.length,
      itemListElement: jobs.slice(0, 50).map((job, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${job.title} at ${job.company_name}`,
        url: `${siteUrl}/jobs/${job.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />
      <main className="mx-auto max-w-4xl px-4 pt-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          <Link href="/" className="hover:text-[#00A651]">
            Jobs
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-900 dark:text-gray-100">{title}</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-gray-500">
          {jobs.length.toLocaleString()} open job{jobs.length === 1 ? "" : "s"} • Updated{" "}
          {new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Africa/Dar_es_Salaam",
          })}{" "}
          • Applying is always free
        </p>

        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
          <p>{entry.introEn}</p>
          <p lang="sw">{entry.introSw}</p>
        </div>

        <div className="mt-6">
          <FunnelCtaStrip />
        </div>

        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 py-16 px-6 text-center">
            <p className="font-medium text-gray-900 dark:text-white">
              No open {kind === "category" ? `${entry.name} ` : ""}jobs
              {kind === "location" ? ` in ${entry.name}` : ""} right now.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              New vacancies are added daily. Browse all current jobs, or check a
              related {kind === "category" ? "category" : "location"} below.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#00A651] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#008C44] transition"
            >
              Browse all jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        <section className="mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
              Browse jobs by category
            </h2>
            <ul className="space-y-1.5 text-sm">
              {relatedCategories.map(({ entry: c, count }) => (
                <li key={c.slug}>
                  <Link
                    href={`/category/${c.slug}`}
                    className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                  >
                    {c.name} jobs in Tanzania ({count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
              Browse jobs by location
            </h2>
            <ul className="space-y-1.5 text-sm">
              {relatedLocations.map(({ entry: l, count }) => (
                <li key={l.slug}>
                  <Link
                    href={`/location/${l.slug}`}
                    className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                  >
                    Jobs in {l.name} ({count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
            Frequently asked questions
          </h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <AlertsCta className="mt-10" />

        <section className="mt-10 rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5 text-sm text-gray-600 dark:text-gray-300">
          <p className="mb-3">
            Popular searches:{" "}
            <Link href="/ajira-mpya" className="font-semibold text-[#00A651] hover:underline">
              Ajira Mpya
            </Link>
            {" · "}
            <Link href="/nafasi-za-kazi" className="font-semibold text-[#00A651] hover:underline">
              Nafasi za Kazi
            </Link>
            {" · "}
            <Link href="/category/it" className="font-semibold text-[#00A651] hover:underline">
              IT Jobs in Tanzania
            </Link>
            {" · "}
            <Link href="/ajira-za-leo" className="font-semibold text-[#00A651] hover:underline">
              Ajira za Leo
            </Link>
            {" · "}
            <Link href="/ajira-za-serikali" className="font-semibold text-[#00A651] hover:underline">
              Ajira za Serikali
            </Link>
            {" · "}
            <Link href="/closing-soon" className="font-semibold text-[#00A651] hover:underline">
              Closing Soon
            </Link>
          </p>
          <p>
            Want a stronger application? See our{" "}
            <Link href="/cv-service" className="font-semibold text-[#00A651] hover:underline">
              CV service
            </Link>
            . Hiring in Tanzania? Reach job seekers with a{" "}
            <Link href="/for-employers" className="font-semibold text-[#00A651] hover:underline">
              featured job listing
            </Link>
            .
          </p>
        </section>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
