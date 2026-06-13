"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitReview } from "@/actions/reviews";
import { StarPicker } from "./StarPicker";

interface Props {
  productId: string;
  productSlug: string;
  isLoggedIn: boolean;
  alreadyReviewed: boolean;
}

export function ReviewForm({
  productId,
  productSlug,
  isLoggedIn,
  alreadyReviewed,
}: Props) {
  const [state, action, pending] = useActionState(submitReview, null);

  if (!isLoggedIn) {
    return (
      <div className="rounded-2xl border border-line bg-ivory-deep px-6 py-8 text-center">
        <p className="font-display text-xl">Share your experience</p>
        <p className="mt-2 text-sm text-muted">
          Sign in to leave a review for this product.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Link
            href="/account/login"
            className="rounded-full bg-ink px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-gold transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/account/signup"
            className="rounded-full border border-ink px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-ivory transition-colors"
          >
            Create account
          </Link>
        </div>
      </div>
    );
  }

  if (alreadyReviewed) {
    return (
      <div className="rounded-2xl border border-line bg-ivory-deep px-6 py-6 text-center text-sm text-muted">
        You&apos;ve already reviewed this product. Thank you!
      </div>
    );
  }

  if (state?.ok) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-8 text-center">
        <p className="font-display text-xl text-emerald-800">Thank you!</p>
        <p className="mt-2 text-sm text-emerald-700">
          Your review has been submitted and will appear once approved.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-5">
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="productSlug" value={productSlug} />

      {state?.error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
          Your rating
        </span>
        <StarPicker name="rating" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="review-body"
          className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted"
        >
          Your review
        </label>
        <textarea
          id="review-body"
          name="body"
          rows={4}
          minLength={10}
          maxLength={1000}
          required
          placeholder="Tell us what you think about the quality, fit, and style…"
          className="rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-ink resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-full bg-ink px-8 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold disabled:opacity-50"
      >
        {pending ? "Submitting…" : "Submit review"}
      </button>
    </form>
  );
}
