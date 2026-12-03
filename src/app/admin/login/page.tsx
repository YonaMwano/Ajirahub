import { createServiceClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  const supabase = createServiceClient();
  const { count } = await supabase
    .from("admins")
    .select("*", { count: "exact", head: true });

  // If no admin exists yet → go to setup
  if ((count || 0) === 0) {
    redirect("/admin/setup");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#00A651] text-2xl font-bold text-white">
            A
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="mt-2 text-sm text-gray-500">AjiraHub Administration</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
