"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSettings } from "@/context/SettingsContext";
import { naira } from "@/lib/format";
import { waCart } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ui/ProductImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    setQty,
    remove,
    subtotal,
    count,
    keyOf,
  } = useCart();
  const s = useSettings();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: EASE }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-2xl">
                Your Cart{" "}
                <span className="text-base text-muted">
                  ({count})
                </span>
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <ShoppingBag
                  className="h-10 w-10 text-gold"
                  strokeWidth={1.2}
                />
                <p className="mt-4 font-display text-2xl">Your cart is empty</p>
                <p className="mt-2 text-sm text-muted">
                  Discover ready-to-wear, fabrics and finishing pieces.
                </p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="mt-6 rounded-full bg-ink px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
                >
                  Explore the shop
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {items.map((item) => {
                    const k = keyOf(item.product.id, item.size);
                    return (
                      <li key={k} className="flex gap-4 py-5">
                        <Link
                          href={`/shop/${item.product.slug}`}
                          onClick={closeCart}
                          className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-cream"
                        >
                          <ProductImage
                            product={item.product}
                            sizes="80px"
                            className="h-full w-full"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/shop/${item.product.slug}`}
                              onClick={closeCart}
                              className="font-display text-lg leading-tight hover:text-gold"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => remove(k)}
                              aria-label={`Remove ${item.product.name}`}
                              className="cursor-pointer text-muted transition-colors hover:text-wine"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          {item.size && (
                            <span className="mt-0.5 text-xs uppercase tracking-wider text-muted">
                              Size · {item.size}
                            </span>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center rounded-full border border-line">
                              <button
                                type="button"
                                onClick={() => setQty(k, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-sm tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(k, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
                              >
                                <Plus className="h-3.5 w-3.5" />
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

                <div className="border-t border-line px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm uppercase tracking-[0.16em] text-muted">
                      Subtotal
                    </span>
                    <span className="font-display text-2xl">
                      {naira(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Shipping & delivery calculated at checkout.
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    <Link
                      href="/checkout"
                      onClick={closeCart}
                      className="flex items-center justify-center rounded-full bg-ink px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
                    >
                      Proceed to Checkout
                    </Link>
                    <a
                      href={waCart(items, subtotal, s.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                    >
                      Order via WhatsApp
                    </a>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
