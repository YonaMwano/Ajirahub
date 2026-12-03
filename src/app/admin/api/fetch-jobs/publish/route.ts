import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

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

  for (const job of jobs) {
    const baseSlug = slugify(`${job.title}-${job.company_name}`);
    const slug = `${baseSlug}-${Date.now().toString(36)}`;

    const { error } = await supabase.from("jobs").insert({
      title: job.title,
      slug,
      company_name: job.company_name,
      location: job.location,
      region: job.region,
      salary_text: job.salary_text,
      description: job.description,
      requirements: job.requirements,
      how_to_apply: job.how_to_apply,
      original_url: job.original_url,
      source: job.source,
      category: job.category,
      status: "published",
      deadline: job.deadline || null,
      posted_at: new Date().toISOString(),
    });

    if (!error) published++;
  }

  return NextResponse.json({ published });
}
