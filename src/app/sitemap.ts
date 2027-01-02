import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { openSeedJobs, seedJobKey } from "@/lib/seed-jobs";
import { categoryCounts, locationCounts } from "@/lib/taxonomy";
import { LANDING_PAGES, companyCounts, landingJobs } from "@/lib/landing";
import { GUIDES } from "@/lib/guides";
import type { Job } from "@/types";

export const revalidate = 3600;

function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    "https://www.ajirahub.online";
  const withProtocol = raw.startsWith("http") ? raw : `https://${raw}`;
  return withProtocol.replace(/\/$/, "");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = siteUrl();
  const now = new Date();
  const today = now.toISOString().slice(0, 10);

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: site,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1,
    },
    {
      url: `${site}/cv-service`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site}/for-employers`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site}/alerts`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...["/about", "/contact", "/privacy", "/terms"].map((path) => ({
      url: `${site}${path}`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${site}/guides`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...GUIDES.map((guide) => ({
      url: `${site}/guides/${guide.slug}`,
      lastModified: new Date(guide.datePublished),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const seedOpen = openSeedJobs(new Set(), today);
  const seedEntries: MetadataRoute.Sitemap = seedOpen.map((job) => ({
    url: `${site}/jobs/${job.slug}`,
    lastModified: new Date(job.updated_at || job.posted_at),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  // Indexable category/location/keyword/company pages only (>= 1 open job);
  // lastmod is the newest job in that group, not a fake "now".
  const taxonomyEntries = (jobs: Job[]): MetadataRoute.Sitemap => [
    ...categoryCounts(jobs).map(({ entry, lastModified }) => ({
      url: `${site}/category/${entry.slug}`,
      lastModified: lastModified || now,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    ...locationCounts(jobs).map(({ entry, lastModified }) => ({
      url: `${site}/location/${entry.slug}`,
      lastModified: lastModified || now,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    // Keyword landing pages with at least one matching open job.
    ...LANDING_PAGES.flatMap((page) => {
      const { jobs: pageJobs } = landingJobs(page.key, jobs);
      if (pageJobs.length === 0) return [];
      const lastModified = pageJobs.reduce<Date | null>((latest, job) => {
        const when = new Date(job.updated_at || job.posted_at);
        return !latest || when > latest ? when : latest;
      }, null);
      return [
        {
          url: `${site}${page.path}`,
          lastModified: lastModified || now,
          changeFrequency: "daily" as const,
          priority: [
              "nafasi-za-kazi-2027",
              "nafasi-za-kazi-january-2027",
              "ajira-mpya-2027",
              "ajira-mpya",
              "ajira-za-leo",
              "nafasi-za-kazi",
            ].includes(
            page.key
          )
            ? 0.9
            : 0.8,
        },
      ];
    }),
    // Company pages for employers with at least one open job.
    ...companyCounts(jobs).map((company) => ({
      url: `${site}/company/${company.slug}`,
      lastModified: company.lastModified || now,
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return [...staticEntries, ...taxonomyEntries(seedOpen), ...seedEntries];
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: jobs, error } = await supabase
      .from("jobs")
      .select("slug, title, company_name, category, region, location, updated_at, posted_at, deadline, status")
      .eq("status", "published")
      .or(`deadline.is.null,deadline.gte.${today}`)
      .order("posted_at", { ascending: false })
      .limit(5000);

    if (error) {
      console.error("sitemap query error:", error.message);
      return [...staticEntries, ...taxonomyEntries(seedOpen), ...seedEntries];
    }

    const jobEntries: MetadataRoute.Sitemap = (jobs || [])
      .filter((job) => job?.slug)
      .map((job) => ({
        url: `${site}/jobs/${job.slug}`,
        lastModified: new Date(
          job.updated_at || job.posted_at || now.toISOString()
        ),
        changeFrequency: "daily" as const,
        priority: 0.8,
      }));

    const dbUrls = new Set(jobEntries.map((entry) => entry.url));
    const uniqueSeedEntries = seedEntries.filter(
      (entry) => !dbUrls.has(entry.url)
    );

    const dbKeys = new Set(
      (jobs || []).map((j) => seedJobKey(j.title || "", j.company_name || ""))
    );
    const mergedOpen = [
      ...((jobs || []) as Job[]),
      ...openSeedJobs(dbKeys, today),
    ];

    return [
      ...staticEntries,
      ...taxonomyEntries(mergedOpen),
      ...jobEntries,
      ...uniqueSeedEntries,
    ];
  } catch (e) {
    console.error("sitemap error:", e);
    return [...staticEntries, ...taxonomyEntries(seedOpen), ...seedEntries];
  }
}
