"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signupCustomer } from "@/actions/customer";
import { GoogleSignIn } from "./GoogleSignIn";

export function SignupForm() {
  const [state, action, pending] = useActionState(signupCustomer, null);

  return (
    <div className="flex flex-col gap-5">
      {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && (
        <>
          <GoogleSignIn mode="signup" />
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-line" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
              or
            </span>
            <div className="h-px flex-1 bg-line" />
          </div>
        </>
      )}

      <form action={action} className="flex flex-col gap-5">
        {state?.error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </p>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Full name
          </label>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            className="rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Password
            <span className="ml-1 font-normal normal-case text-muted/70">(min 8 characters)</span>
          </label>
          <input
            type="password"
            name="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
          />
        </div>

        <p className="text-xs text-muted">
          By creating an account you agree to receive new arrival and collection
          notifications. You can unsubscribe anytime from your account page.
        </p>

        <button
          type="submit"
          disabled={pending}
          className="mt-1 rounded-full bg-ink px-8 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold disabled:opacity-50"
        >
          {pending ? "Creating account…" : "Create account"}
        </button>

        <p className="text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/account/login" className="text-gold hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
