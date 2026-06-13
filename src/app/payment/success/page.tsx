import Link from "next/link";
import { Check } from "lucide-react";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { naira } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Payment confirmed" };

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  const [order, settings] = await Promise.all([
    ref
      ? prisma.order.findUnique({ where: { ref }, include: { items: true } })
      : null,
    getSettings(),
  ]);

  const waMessage = order
    ? waLink(
        [
          `Hello PowerFashionEmpire! My payment for order ${order.ref} is confirmed.`,
          "",
          ...order.items.map(
            (i) => `• ${i.name}${i.size ? ` (${i.size})` : ""} ×${i.quantity} — ${naira(i.price * i.quantity)}`,
          ),
          "",
          `Total paid: ${naira(order.total)}`,
          "",
          "Please confirm delivery details.",
        ].join("\n"),
        settings.whatsapp,
      )
    : null;

  return (
    <section className="wrap flex min-h-[75vh] flex-col items-center justify-center pt-28 pb-20 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-gold-bright/15 text-gold">
        <Check className="h-10 w-10" strokeWidth={1.5} />
      </span>

      <h1 className="mt-8 font-display text-5xl sm:text-6xl">Payment confirmed</h1>

      {order ? (
        <>
          <p className="mt-4 text-muted">
            Order <span className="font-medium text-ink">{order.ref}</span> ·{" "}
            <span className="font-display text-xl text-ink">{naira(order.total)}</span>
          </p>
          <p className="mt-2 max-w-md text-sm text-muted">
            Thank you, {order.customerName}. We&rsquo;ll confirm your delivery details on
            WhatsApp shortly.
          </p>
        </>
      ) : (
        <p className="mt-4 max-w-md text-muted">
          Your payment was successful. We&rsquo;ll be in touch shortly to confirm your order.
        </p>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {waMessage && (
          <a
            href={waMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#25D366] px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
          >
            Chat on WhatsApp
          </a>
        )}
        <Link
          href="/shop"
          className="rounded-full border border-ink/20 px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
        >
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
