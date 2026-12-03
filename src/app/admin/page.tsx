import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminRootPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin/dashboard");
  }

  const supabase = createServiceClient();
  const { count } = await supabase
    .from("admins")
    .select("*", { count: "exact", head: true });

  if ((count || 0) === 0) {
    redirect("/admin/setup");
  }

  redirect("/admin/login");
}
