import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { JobsTable } from "./JobsTable";

export default async function AllJobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; source?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const params = await searchParams;
  const supabase = createServiceClient();

  // Newest published first for easy management
  let query = supabase
    .from("jobs")
    .select(
      "id, title, company_name, location, source, status, is_featured, posted_at, created_at, original_url, slug, deadline, application_address, application_email"
    )
    .order("created_at", { ascending: false })
    .limit(200);

  // Default view: published (unless status filter set)
  if (params.status) {
    query = query.eq("status", params.status);
  } else {
    query = query.eq("status", "published");
  }

  if (params.q) {
    query = query.or(
      `title.ilike.%${params.q}%,company_name.ilike.%${params.q}%`
    );
  }
  if (params.source) {
    query = query.eq("source", params.source);
  }

  const { data: jobs } = await query;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">All Jobs</h1>
        <p className="text-sm text-gray-600 mt-1">
          Newest posts at the top. Edit apply links and share to WhatsApp.
        </p>
      </div>
      <JobsTable initialJobs={jobs || []} />
    </div>
  );
}
