import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { JobCard } from "@/components/jobs/JobCard";
import { FunnelCtaStrip } from "@/components/funnel/Funnel";
import { AlertsCta } from "@/components/alerts/AlertsCta";
import { DirectAdCard } from "@/components/ads/DirectAdCard";
import { fetchOpenJobs } from "@/lib/open-jobs";
import { categoryCounts, locationCounts } from "@/lib/taxonomy";
import {
  LANDING_PAGES,
  companyCounts,
  jobsForCompany,
  landingConfig,
  landingJobs,
  type LandingKey,
} from "@/lib/landing";
import type { Job } from "@/types";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ajirahub.online";
const MAX_LISTED = 50;

function pageMetadata(
  title: string,
  description: string,
  path: string,
  indexable: boolean
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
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

export async function landingMetadata(key: LandingKey): Promise<Metadata> {
  const config = landingConfig(key);
  const allJobs = await fetchOpenJobs();
  const { jobs } = landingJobs(key, allJobs);
  return pageMetadata(
    config.title,
    config.meta(jobs.length),
    config.path,
    jobs.length > 0
  );
}

export async function companyMetadata(slug: string): Promise<Metadata> {
  const allJobs = await fetchOpenJobs();
  const company = companyCounts(allJobs).find((c) => c.slug === slug);
  if (!company) {
    return { title: "Company not found", robots: { index: false, follow: true } };
  }
  const title = `${company.name} Jobs in Tanzania`;
  const description = `${company.count} open job${company.count === 1 ? "" : "s"} at ${company.name} in Tanzania on AjiraHub, with deadlines and official apply links. Applying is always free — never pay anyone for a job.`;
  return pageMetadata(title, description, `/company/${company.slug}`, true);
}

function jsonLdBlocks(
  title: string,
  path: string,
  jobs: Job[],
  faqs?: Array<{ q: string; a: string }>
) {
  const blocks: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Jobs", item: `${siteUrl}/` },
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
      itemListElement: jobs.slice(0, MAX_LISTED).map((job, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${job.title} at ${job.company_name}`,
        url: `${siteUrl}/jobs/${job.slug}`,
      })),
    },
  ];
  if (faqs && faqs.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }
  return blocks;
}

function RelatedLinks({ allJobs, currentPath }: { allJobs: Job[]; currentPath: string }) {
  const categories = categoryCounts(allJobs).slice(0, 8);
  const locations = locationCounts(allJobs).slice(0, 8);
  const companies = companyCounts(allJobs)
    .filter((c) => `/company/${c.slug}` !== currentPath)
    .slice(0, 8);
  return (
    <>
      <section className="mt-12 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
            Browse jobs by category
          </h2>
          <ul className="space-y-1.5 text-sm">
            {categories.map(({ entry, count }) => (
              <li key={entry.slug}>
                <Link
                  href={`/category/${entry.slug}`}
                  className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                >
                  {entry.name} jobs in Tanzania ({count})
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
            {locations.map(({ entry, count }) => (
              <li key={entry.slug}>
                <Link
                  href={`/location/${entry.slug}`}
                  className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                >
                  Jobs in {entry.name} ({count})
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
            Popular job searches
          </h2>
          <ul className="space-y-1.5 text-sm">
            {LANDING_PAGES.filter((p) => p.path !== currentPath).map((p) => (
              <li key={p.key}>
                <Link
                  href={p.path}
                  className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
            Companies hiring in Tanzania
          </h2>
          <ul className="space-y-1.5 text-sm">
            {companies.map((company) => (
              <li key={company.slug}>
                <Link
                  href={`/company/${company.slug}`}
                  className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                >
                  {company.name} jobs ({company.count})
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5 text-sm text-gray-600 dark:text-gray-300">
        <p>
          Want a stronger application? See our{" "}
          <Link href="/cv-service" className="font-semibold text-[#00A651] hover:underline">
            CV service
          </Link>{" "}
          and{" "}
          <Link href="/guides" className="font-semibold text-[#00A651] hover:underline">
            career guides
          </Link>
          . Hiring in Tanzania? Reach job seekers with a{" "}
          <Link href="/for-employers" className="font-semibold text-[#00A651] hover:underline">
            featured job listing
          </Link>
          .
        </p>
      </section>
    </>
  );
}

function JobList({ jobs, emptyText }: { jobs: Job[]; emptyText: string }) {
  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 py-16 px-6 text-center">
        <p className="font-medium text-gray-900 dark:text-white">{emptyText}</p>
        <Link
          href="/nafasi-za-kazi"
          className="mt-5 inline-flex items-center justify-center rounded-full bg-[#00A651] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#008C44] transition"
        >
          Browse all jobs
        </Link>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {jobs.slice(0, MAX_LISTED).map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}

export async function KeywordLandingPage({ landingKey }: { landingKey: LandingKey }) {
  const config = landingConfig(landingKey);
  const allJobs = await fetchOpenJobs();
  const { jobs, secondary } = landingJobs(landingKey, allJobs);
  const secondaryIds = new Set(jobs.map((j) => j.id));
  const closingStrip = secondary.filter((j) => !secondaryIds.has(j.id));

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />
      <main className="mx-auto max-w-4xl px-4 pt-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              jsonLdBlocks(config.title, config.path, jobs, config.faqs)
            ),
          }}
        />
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          <Link href="/" className="hover:text-[#00A651]">
            Jobs
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {config.title}
          </span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
          {config.h1}
        </h1>
        <p className="mt-1.5 text-sm text-gray-500">
          {jobs.length.toLocaleString()} open job{jobs.length === 1 ? "" : "s"} •
          Updated{" "}
          {new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Africa/Dar_es_Salaam",
          })}{" "}
          • Applying is always free
        </p>

        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
          {config.introEn.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <p lang="sw">{config.introSw}</p>
        </div>

        <AlertsCta className="mt-6" />

        <div className="mt-6">
          <FunnelCtaStrip />
        </div>

        <DirectAdCard className="mt-6" />

        <JobList jobs={jobs} emptyText={config.emptyText} />

        {closingStrip.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              Closing soon — apply this week
            </h2>
            <div className="space-y-4">
              {closingStrip.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
            <p className="mt-4 text-sm">
              <Link href="/closing-soon" className="font-semibold text-[#00A651] hover:underline">
                See all jobs closing within 7 days
              </Link>
            </p>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
            Frequently asked questions
          </h2>
          <div className="space-y-5">
            {config.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-1.5 text-sm">
            {config.guideLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[#00A651] hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <RelatedLinks allJobs={allJobs} currentPath={config.path} />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export async function CompanyPage({ slug }: { slug: string }) {
  const allJobs = await fetchOpenJobs();
  const company = companyCounts(allJobs).find((c) => c.slug === slug);
  if (!company) notFound();
  const jobs = jobsForCompany(allJobs, slug);
  const title = `${company.name} Jobs in Tanzania`;
  const path = `/company/${company.slug}`;
  const locations = [...new Set(jobs.map((j) => j.region || j.location).filter(Boolean))];
  const categories = [...new Set(jobs.map((j) => j.category).filter(Boolean))];
  const faqs = [
    {
      q: `How do I apply for ${company.name} jobs?`,
      a: `Open the vacancy you want below and apply through the official employer link or email shown on that listing, before its deadline. Applying is always free — never pay anyone for a job or an interview.`,
    },
    {
      q: `How many ${company.name} jobs are open now?`,
      a: `${company.count} ${company.name} job${company.count === 1 ? " is" : "s are"} currently open on AjiraHub${locations.length ? `, based in ${locations.join(", ")}` : ""}. New vacancies are added daily and expired jobs are removed automatically.`,
    },
    {
      q: `Je, ninalipa kuomba kazi ${company.name}?`,
      a: "Hapana, kuomba kazi ni bure kabisa. Usilipe mtu yeyote kwa kazi au usaili — omba kupitia njia rasmi iliyo kwenye tangazo.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />
      <main className="mx-auto max-w-4xl px-4 pt-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdBlocks(title, path, jobs, faqs)),
          }}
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
          {company.count.toLocaleString()} open job{company.count === 1 ? "" : "s"} •
          Updated daily • Applying is always free
        </p>

        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
          <p>
            {company.name} currently has {company.count} open{" "}
            {company.count === 1 ? "vacancy" : "vacancies"} listed on AjiraHub
            {locations.length > 0 ? ` in ${locations.join(", ")}` : " in Tanzania"}
            {categories.length > 0
              ? `, covering ${categories.join(", ").toLowerCase()} roles`
              : ""}
            . Each listing below shows the job title, location, application
            deadline and the official way to apply, taken from the employer or
            source advert. Read the requirements carefully, tailor your CV to
            the role, and submit well before the closing date — employers
            often shortlist as applications arrive. Applying is always free:
            never pay anyone for a job or an interview at {company.name} or
            anywhere else.
          </p>
          <p lang="sw">
            {company.name} ina nafasi {company.count} za kazi zilizo wazi
            AjiraHub kwa sasa. Kila tangazo hapa chini linaonyesha kazi, mahali,
            tarehe ya mwisho na njia rasmi ya kuomba. Kuomba kazi ni bure
            kabisa — usilipe mtu yeyote kwa kazi au usaili.
          </p>
        </div>

        <div className="mt-6">
          <FunnelCtaStrip />
        </div>

        <JobList
          jobs={jobs}
          emptyText={`No open ${company.name} jobs right now.`}
        />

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

        <RelatedLinks allJobs={allJobs} currentPath={path} />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
