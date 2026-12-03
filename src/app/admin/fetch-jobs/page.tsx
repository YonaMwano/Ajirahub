import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { FetchJobsClient } from "./FetchJobsClient";

export default async function FetchJobsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const supabase = createServiceClient();

  const { data: lastLog } = await supabase
    .from("fetch_logs")
    .select("*")
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">AI Job Fetcher</h1>
        <p className="text-sm text-gray-500 mt-1">
          Powered by Groq • openai/gpt-oss-120b • Real company names only
        </p>
      </div>

      <FetchJobsClient lastLog={lastLog} />
    </div>
  );
}
