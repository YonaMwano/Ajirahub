import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { openSeedJobs } from "@/lib/seed-jobs";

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
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site}/for-employers`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...["/about", "/contact", "/privacy", "/terms"].map((path) => ({
      url: `${site}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  const seedEntries: MetadataRoute.Sitemap = openSeedJobs(new Set(), today).map(
    (job) => ({
      url: `${site}/jobs/${job.slug}`,
      lastModified: new Date(job.updated_at || job.posted_at),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })
  );

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return [...staticEntries, ...seedEntries];
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: jobs, error } = await supabase
      .from("jobs")
      .select("slug, updated_at, posted_at, deadline, status")
      .eq("status", "published")
      .or(`deadline.is.null,deadline.gte.${today}`)
      .order("posted_at", { ascending: false })
      .limit(5000);

    if (error) {
      console.error("sitemap query error:", error.message);
      return [...staticEntries, ...seedEntries];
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

    return [...staticEntries, ...jobEntries, ...uniqueSeedEntries];
  } catch (e) {
    console.error("sitemap error:", e);
    return [...staticEntries, ...seedEntries];
  }
}
