"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";
import { useCart } from "@/context/CartContext";
import { naira } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority }: ProductCardProps) {
  const { add } = useCart();

  return (
    <div className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cream">
        <Link
          href={`/shop/${product.slug}`}
          className="absolute inset-0 z-0"
          aria-label={product.name}
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
            <ProductImage product={product} priority={priority} />
          </div>
        </Link>

        {product.tag && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-ivory/90 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink">
            {product.tag}
          </span>
        )}

        <button
          type="button"
          onClick={() => add(product, product.sizes?.[1])}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 left-3 right-3 z-10 flex translate-y-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-ink/90 px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ivory opacity-100 backdrop-blur transition-all duration-300 hover:bg-ink sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
        >
          <Plus className="h-4 w-4" /> Add to cart
        </button>
      </div>

      <div className="mt-4">
        <span className="eyebrow text-gold-bright">{product.categoryLabel}</span>
        <h3 className="mt-1.5 font-display text-xl leading-snug">
          <Link href={`/shop/${product.slug}`} className="hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium tabular-nums text-ink-soft">
          {naira(product.price)}
        </p>
      </div>
    </div>
  );
}
