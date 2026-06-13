import Link from "next/link";
import { XCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Payment failed" };

export default async function PaymentFailedPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; reason?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <section className="wrap flex min-h-[75vh] flex-col items-center justify-center pt-28 pb-20 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-wine/10 text-wine">
        <XCircle className="h-10 w-10" strokeWidth={1.5} />
      </span>

      <h1 className="mt-8 font-display text-5xl sm:text-6xl">Payment failed</h1>
      <p className="mt-4 max-w-md text-muted">
        Something went wrong with your payment. Your cart is safe — you can try again below or complete your order via WhatsApp.
      </p>

      {ref && (
        <p className="mt-2 text-sm text-muted">
          Reference: <span className="font-medium text-ink">{ref}</span>
        </p>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/checkout"
          className="rounded-full bg-ink px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
        >
          Try again
        </Link>
        <Link
          href="/cart"
          className="rounded-full border border-ink/20 px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
        >
          Back to cart
        </Link>
      </div>
    </section>
  );
}
