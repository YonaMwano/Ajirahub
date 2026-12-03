import { getAdminSession } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  // Login and Setup pages should not show the sidebar
  // We detect them by checking if session exists. 
  // For login/setup the individual pages handle their own full-screen layout.
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#F4F4F0]">
      <AdminSidebar adminName={session.name} />
      <div className="pl-64">
        <main className="min-h-screen p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
