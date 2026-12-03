import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AllJobsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">All Jobs</h1>
      <p className="mt-2 text-gray-500">
        Manage, feature, or delete jobs. Full table coming next.
      </p>
    </div>
  );
}
