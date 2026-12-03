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

  let query = supabase
    .from("jobs")
    .select("*")
    .order("posted_at", { ascending: false })
    .limit(100);

  if (params.q) {
    query = query.or(
      `title.ilike.%${params.q}%,company_name.ilike.%${params.q}%`
    );
  }
  if (params.status) {
    query = query.eq("status", params.status);
  }
  if (params.source) {
    query = query.eq("source", params.source);
  }

  const { data: jobs } = await query;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">All Jobs</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage, feature, or delete jobs
        </p>
      </div>
      <JobsTable initialJobs={jobs || []} />
    </div>
  );
}
