import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { AlertsCta } from "@/components/alerts/AlertsCta";
import { JobCard } from "@/components/jobs/JobCard";
import { MapPin, Clock, Building2, ExternalLink, Share2 } from "lucide-react";
import { timeAgo, arrangeJobText } from "@/lib/utils";
import { isBlockedApplyUrl } from "@/lib/apply-url";
import { getSeedJobBySlug, openSeedJobs } from "@/lib/seed-jobs";
import type { Job } from "@/types";
import Link from "next/link";
import { LinkifiedText } from "@/components/jobs/LinkifiedText";
import { CvCtaCard } from "@/components/funnel/Funnel";
import {
  categoryEntryForValue,
  locationEntryForJob,
} from "@/lib/taxonomy";
import { companyForName } from "@/lib/landing";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ajirahub.online";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: dbJob } = await supabase
    .from("jobs")
    .select("title, company_name, location, description, status, deadline")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  const job = dbJob || getSeedJobBySlug(slug);

  if (!job) {
    return { title: "Job not found" };
  }

  const title = `${job.title} at ${job.company_name}`;
  const description = String(job.description || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 155);

  const expired =
    "deadline" in job &&
    job.deadline &&
    String(job.deadline).slice(0, 10) < new Date().toISOString().slice(0, 10);

  return {
    title,
    ...(expired ? { robots: { index: false, follow: true } } : {}),
    description: description || `${job.title} – ${job.location}, Tanzania`,
    alternates: { canonical: `/jobs/${slug}` },
    openGraph: {
      title,
      description: description || title,
      url: `${siteUrl}/jobs/${slug}`,
      type: "article",
      siteName: "AjiraHub",
    },
    twitter: {
      card: "summary",
      title,
      description: description || title,
    },
  };
}


export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: dbJob } = await supabase
    .from("jobs")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  const job = dbJob || getSeedJobBySlug(slug);

  if (!job) notFound();

  const typedJob = job as Job;
  const safeApplyUrl =
    typedJob.original_url && !isBlockedApplyUrl(typedJob.original_url)
      ? typedJob.original_url
      : typedJob.application_email
        ? `mailto:${typedJob.application_email}?subject=${encodeURIComponent("Application: " + typedJob.title)}`
        : null;

  const { data: similarDb } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "published")
    .neq("slug", typedJob.slug)
    .or(`category.eq.${typedJob.category},region.eq.${typedJob.region}`)
    .order("posted_at", { ascending: false })
    .limit(4);

  const similarSeed = openSeedJobs(new Set()).filter(
    (j) =>
      j.slug !== typedJob.slug &&
      (j.category === typedJob.category || j.region === typedJob.region)
  );

  const similar = [...((similarDb || []) as Job[]), ...similarSeed]
    .filter(
      (j, idx, arr) => arr.findIndex((x) => x.slug === j.slug) === idx
    )
    .sort(
      (a, b) =>
        new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
    )
    .slice(0, 4);

  const deadlineLeft = typedJob.deadline
    ? Math.ceil(
        (new Date(typedJob.deadline).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24)
      )
    : null;

  const categoryEntry = categoryEntryForValue(typedJob.category);
  const locationEntry = locationEntryForJob(typedJob);
  const companyEntry = companyForName(typedJob.company_name);


  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />

      <main className="mx-auto max-w-3xl px-4 pt-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "JobPosting",
              title: typedJob.title,
              description: String(typedJob.description || "").slice(0, 5000),
              datePosted: typedJob.posted_at,
              validThrough: typedJob.deadline || undefined,
              hiringOrganization: {
                "@type": "Organization",
                name: typedJob.company_name,
              },
              jobLocation: {
                "@type": "Place",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: typedJob.location,
                  addressCountry: "TZ",
                },
              },
              url: `${siteUrl}/jobs/${typedJob.slug}`,
            }),
          }}
        />
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3 flex-wrap">
            <Link href="/" className="hover:text-[#00A651]">
              Jobs
            </Link>
            {categoryEntry && (
              <>
                <span>/</span>
                <Link
                  href={`/category/${categoryEntry.slug}`}
                  className="hover:text-[#00A651]"
                >
                  {categoryEntry.name} Jobs
                </Link>
              </>
            )}
            {locationEntry && (
              <>
                <span>/</span>
                <Link
                  href={`/location/${locationEntry.slug}`}
                  className="hover:text-[#00A651]"
                >
                  Jobs in {locationEntry.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="truncate">{typedJob.title}</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-gray-900 dark:text-white">
            {typedJob.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-700 dark:text-gray-300">
            {companyEntry ? (
              <Link
                href={`/company/${companyEntry.slug}`}
                className="inline-flex items-center gap-1.5 font-medium text-gray-900 dark:text-gray-100 hover:text-[#00A651]"
              >
                <Building2 className="h-4 w-4" />
                {typedJob.company_name}
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-medium text-gray-900 dark:text-gray-100">
                <Building2 className="h-4 w-4" />
                {typedJob.company_name}
              </span>
            )}
            {locationEntry ? (
              <Link
                href={`/location/${locationEntry.slug}`}
                className="inline-flex items-center gap-1.5 hover:text-[#00A651]"
              >
                <MapPin className="h-4 w-4" />
                {typedJob.location}
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {typedJob.location}
              </span>
            )}
            <span className="text-gray-400">{timeAgo(typedJob.posted_at)}</span>
          </div>

          {deadlineLeft !== null && (
            <div className="mt-3">
              {deadlineLeft > 0 ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 px-3 py-1 text-sm font-medium text-amber-700 dark:text-amber-400">
                  <Clock className="h-4 w-4" />
                  {deadlineLeft} day{deadlineLeft !== 1 ? "s" : ""} left
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 dark:bg-red-950/40 px-3 py-1 text-sm font-medium text-red-600">
                  Deadline passed
                </span>
              )}
            </div>
          )}
        </div>

        <article className="max-w-none mb-10 text-gray-800 dark:text-gray-200">
          <h2 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">About the Job</h2>
          <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
            {arrangeJobText(typedJob.description)}
          </div>

          {typedJob.requirements && (
            <>
              <h2 className="text-lg font-bold mt-8 mb-3 text-gray-900 dark:text-white">Requirements</h2>
              <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
                {arrangeJobText(typedJob.requirements || "")}
              </div>
            </>
          )}

          {typedJob.how_to_apply && (
            <>
              <h2 className="text-lg font-bold mt-8 mb-3 text-gray-900 dark:text-white">How to Apply</h2>
              <LinkifiedText text={arrangeJobText(typedJob.how_to_apply || "")} />
              {(typedJob.application_email || typedJob.application_address) && (
                <div className="mt-5 space-y-4">
                  {typedJob.application_address && (
                    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/40 p-4">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">
                        Application Address:
                      </h3>
                      <p className="whitespace-pre-line text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                        {typedJob.application_address}
                      </p>
                    </div>
                  )}
                  {typedJob.application_email && (
                    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/40 p-4">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">
                        Application Email:
                      </h3>
                      <a
                        href={`mailto:${typedJob.application_email}?subject=${encodeURIComponent("Application: " + typedJob.title)}`}
                        className="text-sm font-medium text-[#00A651] underline underline-offset-2 break-all"
                      >
                        {typedJob.application_email}
                      </a>
                    </div>
                  )}
                </div>
              )}
              {safeApplyUrl && (
              <div className="mt-5">
                <a
                  href={safeApplyUrl}
                  target={safeApplyUrl.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer nofollow"
                  data-ajira-apply="1"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#00A651] px-8 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#008C44] transition"
                >
                  {safeApplyUrl.startsWith("mailto:")
                    ? "Send CV by Email"
                    : "Apply for this Job"}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              )}
            </>
          )}
        </article>

        <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/30 p-5 text-sm leading-relaxed text-amber-900 dark:text-amber-200">
          <strong>Applying is always free.</strong> Never pay anyone for a
          job, an interview, or a promise of employment — AjiraHub never
          charges job seekers. Apply only through the official employer or
          source link/email on this page, and check the deadline before
          applying.
        </div>

        <CvCtaCard />

        <AlertsCta className="mb-8" />

        <div className="mb-12 flex flex-wrap gap-3">
          <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
            <Share2 className="h-4 w-4" />
            Share:
          </span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              typedJob.title + " - " + siteUrl + "/jobs/" + typedJob.slug
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#25D366]/10 px-4 py-1.5 text-sm font-medium text-[#25D366] hover:bg-[#25D366]/20"
          >
            WhatsApp
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(
              siteUrl + "/jobs/" + typedJob.slug
            )}&text=${encodeURIComponent(typedJob.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#0088cc]/10 px-4 py-1.5 text-sm font-medium text-[#0088cc] hover:bg-[#0088cc]/20"
          >
            Telegram
          </a>
        </div>

        <nav aria-label="Popular job searches" className="mb-12 text-sm text-gray-600 dark:text-gray-300">
          Popular searches:{" "}
          <Link href="/ajira-mpya" className="font-semibold text-[#00A651] hover:underline">
            Ajira Mpya
          </Link>
          {" · "}
          <Link href="/ajira-za-leo" className="font-semibold text-[#00A651] hover:underline">
            Ajira za Leo
          </Link>
          {" · "}
          <Link href="/nafasi-za-kazi" className="font-semibold text-[#00A651] hover:underline">
            Nafasi za Kazi Tanzania
          </Link>
          {" · "}
          <Link href="/category/it" className="font-semibold text-[#00A651] hover:underline">
            IT Jobs in Tanzania
          </Link>
        </nav>

        {similar.length > 0 && (
          <section>
            <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Similar Jobs</h2>
            <div className="space-y-4">
              {similar.map((j) => (
                <JobCard key={j.id} job={j} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
