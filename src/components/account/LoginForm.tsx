"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginCustomer } from "@/actions/customer";
import { GoogleSignIn } from "./GoogleSignIn";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginCustomer, null);

  return (
    <div className="flex flex-col gap-5">
      {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && (
        <>
          <GoogleSignIn mode="signin" />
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
          </label>
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
            className="rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="mt-2 rounded-full bg-ink px-8 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold disabled:opacity-50"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>

        <p className="text-center text-sm text-muted">
          Don&apos;t have an account?{" "}
          <Link href="/account/signup" className="text-gold hover:underline">
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
}
