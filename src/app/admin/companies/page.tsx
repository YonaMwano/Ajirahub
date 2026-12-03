import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function CompaniesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
      <p className="mt-2 text-gray-500">
        Companies currently hiring.
      </p>
    </div>
  );
}
