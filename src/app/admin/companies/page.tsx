import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function CompaniesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const supabase = createServiceClient();

  const { data: jobs } = await supabase
    .from("jobs")
    .select("company_name")
    .eq("status", "published");

  const companyMap = new Map<string, number>();
  (jobs || []).forEach((j) => {
    companyMap.set(j.company_name, (companyMap.get(j.company_name) || 0) + 1);
  });

  const companies = Array.from(companyMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Companies</h1>
        <p className="text-sm text-gray-500 mt-1">
          Companies currently hiring (from published jobs)
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-6 py-3 font-medium">Company</th>
              <th className="px-6 py-3 font-medium">Active Jobs</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {companies.map((c) => (
              <tr key={c.name} className="hover:bg-gray-50">
                <td className="px-6 py-3.5 font-medium">{c.name}</td>
                <td className="px-6 py-3.5 text-gray-600">{c.count}</td>
              </tr>
            ))}
            {companies.length === 0 && (
              <tr>
                <td colSpan={2} className="px-6 py-16 text-center text-gray-400">
                  No companies yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
