import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function FetchJobsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">AI Job Fetcher</h1>
      <p className="mt-2 text-gray-500">
        Powered by Groq. Full fetch UI coming next.
      </p>
    </div>
  );
}
