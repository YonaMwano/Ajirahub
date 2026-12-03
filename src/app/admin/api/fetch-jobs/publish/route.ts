import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { slugify, isValidCompanyName } from "@/lib/utils";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { jobs } = await req.json();
  if (!Array.isArray(jobs) || jobs.length === 0) {
    return NextResponse.json({ error: "No jobs to publish" }, { status: 400 });
  }

  const supabase = createServiceClient();
  let published = 0;
  let skipped = 0;

  for (const job of jobs) {
    // Final safety gate – never publish Unknown Company
    if (!isValidCompanyName(job.company_name)) {
      skipped++;
      continue;
    }
    if (!job.title || !job.original_url || !job.description) {
      skipped++;
      continue;
    }

    const baseSlug = slugify(`${job.title}-${job.company_name}`);
    const slug = `${baseSlug}-${Date.now().toString(36)}`;

    const { error } = await supabase.from("jobs").insert({
      title: job.title.trim(),
      slug,
      company_name: job.company_name.trim(),
      location: job.location || "Tanzania",
      region: job.region || null,
      salary_text: job.salary_text || "Negotiable",
      description: job.description,
      requirements: job.requirements || null,
      how_to_apply: job.how_to_apply || null,
      original_url: job.original_url,
      source: job.source || "AI Fetched",
      category: job.category || "Other",
      status: "published",
      deadline: job.deadline || null,
      posted_at: new Date().toISOString(),
    });

    if (!error) published++;
    else skipped++;
  }

  return NextResponse.json({ published, skipped });
}
