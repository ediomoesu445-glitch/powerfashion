import { redirect } from "next/navigation";
import { getCustomerSession } from "@/lib/customer-auth";
import { SignupForm } from "@/components/account/SignupForm";

export const metadata = { title: "Create account" };

export default async function SignupPage() {
  const session = await getCustomerSession();
  if (session) redirect("/account");

  return (
    <div>
      <p className="eyebrow text-gold mb-3">Join PowerFashionEmpire</p>
      <h1 className="font-display text-4xl sm:text-5xl">Create account</h1>
      <p className="mt-3 text-muted">
        Be the first to know when new pieces and collections drop.
      </p>
      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <SignupForm />
      </div>
    </div>
  );
}
