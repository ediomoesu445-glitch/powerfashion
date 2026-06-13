import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = { title: "Admin Login" };

export default async function AdminLoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/admin");

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-6 py-12">
      <div className="w-full max-w-sm rounded-2xl bg-ivory p-8 shadow-2xl">
        <Link href="/" className="font-display text-2xl tracking-tight">
          Power<span className="text-gold-bright">Fashion</span>Empire
        </Link>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
          Control Panel
        </p>
        <h1 className="mt-7 font-display text-3xl">Welcome back</h1>
        <p className="mt-1 text-sm text-muted">Sign in to manage your store.</p>
        <div className="mt-6">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
