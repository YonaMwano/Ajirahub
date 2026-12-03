import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { RefreshCw, Briefcase, Users, TrendingUp, DollarSign } from "lucide-react";
import { format } from "date-fns";

export default async function DashboardPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const supabase = createServiceClient();
  const today = new Date().toISOString().slice(0, 10);

  const { count: totalJobs } = await supabase
    .from("jobs")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const { count: todayJobs } = await supabase
    .from("jobs")
    .select("*", { count: "exact", head: true })
    .eq("status", "published")
    .gte("posted_at", today);

  const { data: latestJobs } = await supabase
    .from("jobs")
    .select("id, title, company_name, source, status, posted_at, is_featured")
    .order("posted_at", { ascending: false })
    .limit(10);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {greeting}, {session.name}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {format(new Date(), "EEEE, d MMMM yyyy")}
          </p>
        </div>
        <Link
          href="/admin/fetch-jobs"
          className="inline-flex items-center gap-2 rounded-xl bg-[#00A651] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#008C44] transition"
        >
          <RefreshCw className="h-4 w-4" />
          Fetch New Jobs Now
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Jobs Today</p>
              <p className="mt-1 text-2xl font-bold">{todayJobs || 0}</p>
            </div>
            <div className="rounded-xl p-2.5 bg-green-50 text-[#00A651]">
              <Briefcase className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Published</p>
              <p className="mt-1 text-2xl font-bold">{totalJobs || 0}</p>
            </div>
            <div className="rounded-xl p-2.5 bg-blue-50 text-blue-600">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Visitors Today</p>
              <p className="mt-1 text-2xl font-bold">—</p>
              <p className="mt-1 text-xs text-gray-400">Coming soon</p>
            </div>
            <div className="rounded-xl p-2.5 bg-purple-50 text-purple-600">
              <Users className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Ad Revenue Est.</p>
              <p className="mt-1 text-2xl font-bold">$0.00</p>
              <p className="mt-1 text-xs text-gray-400">Connect Adsterra</p>
            </div>
            <div className="rounded-xl p-2.5 bg-amber-50 text-amber-600">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Latest Jobs */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Latest 10 Jobs</h2>
          <Link href="/admin/jobs" className="text-sm text-[#00A651] hover:underline">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Company</th>
                <th className="px-6 py-3 font-medium">Source</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Posted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(latestJobs || []).map((job: any) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3.5 font-medium max-w-xs truncate text-gray-900">
                    {job.title}
                    {job.is_featured && (
                      <span className="ml-2 text-xs text-amber-600">★ Featured</span>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-gray-600">{job.company_name}</td>
                  <td className="px-6 py-3.5 text-gray-500">{job.source}</td>
                  <td className="px-6 py-3.5">
                    <span className="inline-flex rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700">
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-gray-500">
                    {format(new Date(job.posted_at), "d MMM")}
                  </td>
                </tr>
              ))}
              {(!latestJobs || latestJobs.length === 0) && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    No jobs yet. Go to Fetch Jobs to start.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
