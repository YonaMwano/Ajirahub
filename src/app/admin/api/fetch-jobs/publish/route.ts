import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { slugify, isValidCompanyName, normalizeCategory } from "@/lib/utils";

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
  const errors: string[] = [];

  for (const job of jobs) {
    if (!isValidCompanyName(job.company_name)) {
      skipped++;
      continue;
    }
    if (!job.title || !job.original_url || !job.description) {
      skipped++;
      continue;
    }

    const baseSlug = slugify(`${job.title}-${job.company_name}`);
    const slug = `${baseSlug}-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 6)}`;

    const today = new Date().toISOString().slice(0, 10);
    let deadline = job.deadline ? String(job.deadline).slice(0, 10) : null;
    if (deadline && deadline < today) {
      deadline = null;
    }

    const { error } = await supabase.from("jobs").insert({
      title: String(job.title).trim(),
      slug,
      company_name: String(job.company_name).trim(),
      location: job.location || "Tanzania",
      region: job.region || null,
      salary_text: job.salary_text || "Negotiable",
      description: job.description,
      requirements: job.requirements || null,
      how_to_apply: job.how_to_apply || null,
      original_url: job.original_url,
      application_email: job.application_email || null,
      application_address: job.application_address || null,
      source: job.source || "AI Fetched",
      category: normalizeCategory(job.category, String(job.title || ""), String(job.description || "")),
      status: "published",
      deadline,
      posted_at: new Date().toISOString(),
    });

    if (!error) {
      published++;
    } else {
      skipped++;
      errors.push(error.message);
    }
  }

  return NextResponse.json({
    published,
    skipped,
    errors: errors.slice(0, 3),
  });
}
