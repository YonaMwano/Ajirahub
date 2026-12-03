import { getAdminSession } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  // Login & Setup pages render without sidebar
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-gray-900">
      <AdminSidebar adminName={session.name} />
      <div className="pl-64">
        <main className="min-h-screen p-6 md:p-8 text-gray-900 [&_h1]:text-gray-900 [&_h2]:text-gray-900 [&_p]:text-gray-600">{children}</main>
      </div>
    </div>
  );
}
