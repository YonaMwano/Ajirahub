import type { MetadataRoute } from "next";
import { createServiceClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://ajirahub.online";
  const today = new Date().toISOString().slice(0, 10);

  const entries: MetadataRoute.Sitemap = [
    {
      url: site,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    {
      url: `${site}/saved`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.3,
    },
  ];

  try {
    const supabase = createServiceClient();
    const { data: jobs } = await supabase
      .from("jobs")
      .select("slug, updated_at, posted_at, deadline")
      .eq("status", "published")
      .or(`deadline.is.null,deadline.gte.${today}`)
      .order("posted_at", { ascending: false })
      .limit(2000);

    for (const job of jobs || []) {
      if (!job.slug) continue;
      entries.push({
        url: `${site}/jobs/${job.slug}`,
        lastModified: new Date(job.updated_at || job.posted_at || Date.now()),
        changeFrequency: "daily",
        priority: 0.8,
      });
    }
  } catch (e) {
    console.error("sitemap jobs error", e);
  }

  return entries;
}
