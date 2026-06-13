import { redirect } from "next/navigation";
import { getCustomerSession } from "@/lib/customer-auth";
import { LoginForm } from "@/components/account/LoginForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  const session = await getCustomerSession();
  if (session) redirect("/account");

  return (
    <div>
      <p className="eyebrow text-gold-bright mb-3">Your account</p>
      <h1 className="font-display text-4xl sm:text-5xl">Welcome back</h1>
      <p className="mt-3 text-muted">
        Sign in to manage your notification preferences and reviews.
      </p>
      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <LoginForm />
      </div>
    </div>
  );
}
