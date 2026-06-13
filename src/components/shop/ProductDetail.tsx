"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";
import { useCart } from "@/context/CartContext";
import { useSettings } from "@/context/SettingsContext";
import { naira } from "@/lib/format";
import { waOrder } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const s = useSettings();
  const hasSizes = !!product.sizes?.length;
  const [size, setSize] = useState(product.sizes?.[1] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product, hasSizes ? size : undefined, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="wrap pt-28 pb-20 lg:pt-32">
      <nav className="text-xs uppercase tracking-[0.14em] text-muted">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cream shadow-[var(--shadow-soft)] sm:col-span-5">
            <ProductImage
              product={product}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Details */}
        <div className="lg:py-4">
          <span className="eyebrow text-gold-bright">{product.categoryLabel}</span>
          <h1 className="mt-2 text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-3 font-display text-3xl text-ink-soft">
            {naira(product.price)}
          </p>
          <p className="mt-5 max-w-prose leading-relaxed text-muted">
            {product.description}
          </p>

          {/* Sizes */}
          {hasSizes && (
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Size</span>
                <Link
                  href="/bespoke"
                  className="text-xs uppercase tracking-wider text-gold hover:underline"
                >
                  Need it tailored?
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes!.map((s) => {
                  const active = size === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      aria-pressed={active}
                      className={`min-w-12 cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-colors ${
                        active
                          ? "border-ink bg-ink text-ivory"
                          : "border-line text-ink hover:border-ink"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + actions */}
          <div className="mt-7 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-line">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="grid h-12 w-12 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="grid h-12 w-12 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Added
                </>
              ) : (
                "Add to cart"
              )}
            </button>
          </div>

          <a
            href={waOrder(product, s.whatsapp, hasSizes ? size : undefined)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            Order on WhatsApp
          </a>

          {/* Trust */}
          <ul className="mt-8 grid gap-3 border-t border-line pt-6 text-sm text-muted sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-gold" strokeWidth={1.6} /> 3-day delivery
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={1.6} /> Secure payment
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" strokeWidth={1.6} /> Hand-finished
            </li>
          </ul>

          {/* Details list */}
          <div className="mt-8">
            <h2 className="text-sm font-medium uppercase tracking-[0.14em]">
              Details
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
