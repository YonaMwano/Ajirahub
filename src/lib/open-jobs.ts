import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { openSeedJobs, seedJobKey } from "@/lib/seed-jobs";
import { isFeaturedActive } from "@/lib/funnel";
import type { Job } from "@/types";

/**
 * All currently open jobs: published database jobs whose deadline has not
 * passed (or that carry no deadline), merged with open seed jobs and
 * deduped by title+company. Featured first, then newest.
 * Cached per request so metadata + page share one fetch.
 */
export const fetchOpenJobs = cache(async (): Promise<Job[]> => {
  const supabase = await createClient();
  const today = new Date().toISOString().slice(0, 10);

  const { data } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "published")
    .or(`deadline.is.null,deadline.gte.${today}`)
    .order("is_featured", { ascending: false })
    .order("posted_at", { ascending: false })
    .limit(500);

  const dbJobs = (data || []) as Job[];
  const existingKeys = new Set(
    dbJobs.map((j) => seedJobKey(j.title, j.company_name))
  );
  const seedOpen = openSeedJobs(existingKeys, today);

  return [...dbJobs, ...seedOpen].sort((a, b) => {
    const aFeatured = isFeaturedActive(a);
    const bFeatured = isFeaturedActive(b);
    if (aFeatured !== bFeatured) return aFeatured ? -1 : 1;
    return new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime();
  });
});
