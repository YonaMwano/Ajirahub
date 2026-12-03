import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminIndexPage() {
  const session = await getAdminSession();

  // Already logged in → go to dashboard
  if (session) {
    redirect("/admin/dashboard");
  }

  // Check if any admin exists
  const supabase = createServiceClient();
  const { count } = await supabase
    .from("admins")
    .select("*", { count: "exact", head: true });

  if ((count || 0) === 0) {
    redirect("/admin/setup");
  }

  redirect("/admin/login");
}
