import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function FeaturedPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Featured Jobs</h1>
      <p className="mt-2 text-gray-500">
        Jobs that appear at the top with yellow background.
      </p>
    </div>
  );
}
