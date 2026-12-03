import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Star, Plus } from "lucide-react";
import { format } from "date-fns";

export default async function FeaturedPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const supabase = createServiceClient();

  const { data: featured } = await supabase
    .from("jobs")
    .select("*")
    .eq("is_featured", true)
    .eq("status", "published")
    .order("posted_at", { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Featured Jobs</h1>
          <p className="text-sm text-gray-500 mt-1">
            Jobs that appear at the top with yellow background
          </p>
        </div>
        <Link
          href="/admin/jobs"
          className="inline-flex items-center gap-2 rounded-xl bg-[#00A651] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#008C44]"
        >
          <Plus className="h-4 w-4" />
          Manage from All Jobs
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-6 py-3 font-medium">Job</th>
              <th className="px-6 py-3 font-medium">Company</th>
              <th className="px-6 py-3 font-medium">Location</th>
              <th className="px-6 py-3 font-medium">Posted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {(featured || []).map((job) => (
              <tr key={job.id} className="hover:bg-gray-50">
                <td className="px-6 py-3.5 font-medium">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    {job.title}
                  </div>
                </td>
                <td className="px-6 py-3.5 text-gray-600">{job.company_name}</td>
                <td className="px-6 py-3.5 text-gray-500">{job.location}</td>
                <td className="px-6 py-3.5 text-gray-500">
                  {format(new Date(job.posted_at), "d MMM yyyy")}
                </td>
              </tr>
            ))}
            {(!featured || featured.length === 0) && (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center text-gray-400">
                  No featured jobs yet. Go to All Jobs and mark some as Featured.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
