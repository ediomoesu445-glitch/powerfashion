"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CreditCard, Landmark, Truck, Wallet } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSettings } from "@/context/SettingsContext";
import { naira } from "@/lib/format";
import { waCart } from "@/lib/whatsapp";
import { createOrder } from "@/actions/orders";
import { ProductImage } from "@/components/ui/ProductImage";
import type { CartItem } from "@/lib/types";

const field =
  "w-full rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

const PAYMENTS = [
  { id: "paystack", label: "Card · Paystack", icon: CreditCard },
  { id: "flutterwave", label: "Flutterwave", icon: Wallet },
  { id: "transfer", label: "Bank Transfer", icon: Landmark },
  { id: "delivery", label: "Pay on Delivery", icon: Truck },
] as const;

interface PlacedOrder {
  ref: string;
  items: CartItem[];
  total: number;
}

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const s = useSettings();
  const [payment, setPayment] = useState<string>(PAYMENTS[0].id);
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    const snapshotItems = [...items];
    const snapshotTotal = subtotal;
    setBusy(true);

    const orderPayload = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || "") || undefined,
      address: String(fd.get("address") || ""),
      city: String(fd.get("city") || ""),
      state: String(fd.get("state") || ""),
      total: snapshotTotal,
      items: snapshotItems.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        price: i.product.price,
        size: i.size,
        quantity: i.quantity,
      })),
    };

    // Card payments — redirect to gateway
    if (payment === "paystack" || payment === "flutterwave") {
      const endpoint = payment === "paystack"
        ? "/api/payment/paystack/init"
        : "/api/payment/flutterwave/init";
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderPayload),
        });
        const data = await res.json();
        if (!res.ok || data.error) {
          alert(data.error || "Payment could not be started. Please try again.");
          setBusy(false);
          return;
        }
        clear();
        window.location.href = data.url;
      } catch {
        alert("Network error. Please check your connection and try again.");
        setBusy(false);
      }
      return;
    }

    // Bank transfer / pay on delivery — save order directly
    let ref = `PFE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    try {
      const res = await createOrder({
        customerName: orderPayload.name,
        phone: orderPayload.phone,
        email: orderPayload.email,
        address: orderPayload.address,
        city: orderPayload.city,
        state: orderPayload.state,
        paymentMethod: payment,
        total: snapshotTotal,
        items: orderPayload.items,
      });
      ref = res.ref;
    } catch {
      /* keep local ref if saving fails */
    }

    setPlaced({ ref, items: snapshotItems, total: snapshotTotal });
    clear();
    setBusy(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- Confirmation screen ---
  if (placed) {
    return (
      <section className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-28 pb-20 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-bright/20 text-gold">
          <Check className="h-8 w-8" />
        </span>
        <h1 className="mt-6 text-4xl sm:text-5xl">Thank you</h1>
        <p className="mt-3 max-w-md text-muted">
          Your order <span className="font-medium text-ink">{placed.ref}</span> has
          been received. We&rsquo;ll confirm payment and delivery with you shortly.
        </p>
        <p className="mt-1 font-display text-2xl">{naira(placed.total)}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={waCart(placed.items, placed.total, s.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#25D366] px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
          >
            Confirm on WhatsApp
          </a>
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

  // --- Empty cart ---
  if (items.length === 0) {
    return (
      <section className="wrap flex min-h-[60vh] flex-col items-center justify-center pt-28 text-center">
        <h1 className="font-display text-4xl">Your cart is empty</h1>
        <p className="mt-3 text-muted">Add a piece before checking out.</p>
        <Link
          href="/shop"
          className="mt-8 rounded-full bg-ink px-8 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
        >
          Explore the shop
        </Link>
      </section>
    );
  }

  // --- Checkout form ---
  return (
    <section className="wrap pt-28 pb-20 lg:pt-32">
      <h1 className="text-4xl sm:text-5xl">Checkout</h1>

      <form onSubmit={submit} className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          {/* Contact */}
          <fieldset>
            <legend className="font-display text-2xl">Contact</legend>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="co-name" className={labelCls}>Full name</label>
                <input id="co-name" name="name" required placeholder="Your name" className={field} />
              </div>
              <div>
                <label htmlFor="co-phone" className={labelCls}>Phone / WhatsApp</label>
                <input id="co-phone" name="phone" required type="tel" placeholder="+234 ..." className={field} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="co-email" className={labelCls}>Email</label>
                <input id="co-email" name="email" type="email" placeholder="you@email.com" className={field} />
              </div>
            </div>
          </fieldset>

          {/* Delivery */}
          <fieldset>
            <legend className="font-display text-2xl">Delivery</legend>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="co-address" className={labelCls}>Address</label>
                <input id="co-address" name="address" required placeholder="Street address" className={field} />
              </div>
              <div>
                <label htmlFor="co-city" className={labelCls}>City</label>
                <input id="co-city" name="city" required placeholder="e.g. Uyo" className={field} />
              </div>
              <div>
                <label htmlFor="co-state" className={labelCls}>State</label>
                <input id="co-state" name="state" required placeholder="e.g. Akwa Ibom" className={field} />
              </div>
            </div>
          </fieldset>

          {/* Payment */}
          <fieldset>
            <legend className="font-display text-2xl">Payment</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {PAYMENTS.map((p) => {
                const active = payment === p.id;
                return (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 transition-colors ${
                      active ? "border-ink bg-cream" : "border-line hover:border-ink/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={p.id}
                      checked={active}
                      onChange={() => setPayment(p.id)}
                      className="sr-only"
                    />
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full ${
                        active ? "bg-ink text-ivory" : "bg-cream text-gold"
                      }`}
                    >
                      <p.icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span className="text-sm font-medium">{p.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="rounded-2xl border border-line bg-ivory-deep p-7">
            <h2 className="font-display text-2xl">Your Order</h2>
            <ul className="mt-5 space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size ?? "-"}`}
                  className="flex gap-3"
                >
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-md bg-cream">
                    <ProductImage product={item.product} sizes="48px" className="h-full w-full" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <span className="text-sm leading-tight">{item.product.name}</span>
                    <span className="text-xs text-muted">
                      Qty {item.quantity}
                      {item.size ? ` · ${item.size}` : ""}
                    </span>
                  </div>
                  <span className="text-sm tabular-nums">
                    {naira(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-between border-t border-line pt-5">
              <span className="font-medium">Total</span>
              <span className="font-display text-2xl">{naira(subtotal)}</span>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="mt-6 w-full cursor-pointer rounded-full bg-ink px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60"
            >
              {busy ? "Placing order…" : "Place order"}
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Secured by Paystack & Flutterwave · or pay on delivery
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
}
