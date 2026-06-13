import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata = { title: "Admin" };

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-ivory-deep text-ink">
      <AdminSidebar user={user} />
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
