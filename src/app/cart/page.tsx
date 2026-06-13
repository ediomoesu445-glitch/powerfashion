"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSettings } from "@/context/SettingsContext";
import { naira } from "@/lib/format";
import { waCart } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ui/ProductImage";

export default function CartPage() {
  const { items, subtotal, setQty, remove, keyOf, count } = useCart();
  const s = useSettings();

  if (items.length === 0) {
    return (
      <section className="wrap flex min-h-[60vh] flex-col items-center justify-center pt-28 text-center">
        <ShoppingBag className="h-12 w-12 text-gold" strokeWidth={1.2} />
        <h1 className="mt-6 font-display text-4xl">Your cart is empty</h1>
        <p className="mt-3 max-w-sm text-muted">
          Looks like you haven&rsquo;t added anything yet. Let&rsquo;s change that.
        </p>
        <Link
          href="/shop"
          className="mt-8 rounded-full bg-ink px-8 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
        >
          Explore the shop
        </Link>
      </section>
    );
  }

  return (
    <section className="wrap pt-28 pb-20 lg:pt-32">
      <h1 className="text-4xl sm:text-5xl">Your Cart</h1>
      <p className="mt-2 text-muted">
        {count} item{count === 1 ? "" : "s"}
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item) => {
            const k = keyOf(item.product.id, item.size);
            return (
              <li key={k} className="flex gap-5 py-6">
                <Link
                  href={`/shop/${item.product.slug}`}
                  className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-cream"
                >
                  <ProductImage product={item.product} sizes="96px" className="h-full w-full" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="eyebrow text-gold-bright">{item.product.categoryLabel}</span>
                      <h2 className="mt-1 font-display text-xl">
                        <Link href={`/shop/${item.product.slug}`} className="hover:text-gold">
                          {item.product.name}
                        </Link>
                      </h2>
                      {item.size && (
                        <p className="mt-0.5 text-xs uppercase tracking-wider text-muted">
                          Size · {item.size}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(k)}
                      aria-label={`Remove ${item.product.name}`}
                      className="cursor-pointer text-muted transition-colors hover:text-wine"
                    >
                      <Trash2 className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center rounded-full border border-line">
                      <button
                        type="button"
                        onClick={() => setQty(k, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQty(k, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-medium tabular-nums">
                      {naira(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="rounded-2xl border border-line bg-ivory-deep p-7">
            <h2 className="font-display text-2xl">Order Summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="tabular-nums">{naira(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery</dt>
                <dd className="text-muted">Calculated at checkout</dd>
              </div>
            </dl>
            <div className="mt-5 flex justify-between border-t border-line pt-5">
              <span className="font-medium">Total</span>
              <span className="font-display text-2xl">{naira(subtotal)}</span>
            </div>
            <Link
              href="/checkout"
              className="mt-6 flex items-center justify-center rounded-full bg-ink px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
            >
              Proceed to Checkout
            </Link>
            <a
              href={waCart(items, subtotal, s.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            >
              Order via WhatsApp
            </a>
            <Link
              href="/shop"
              className="mt-4 block text-center text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
