import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { getAdminSession } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin-login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-base)] font-[family-name:var(--font-body)] lg:flex-row">
      <AdminSidebar />
      <main className="flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}