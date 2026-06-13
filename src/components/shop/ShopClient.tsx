"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { CATEGORIES } from "@/lib/products";
import type { Category, Product } from "@/lib/types";

type Filter = Category | "all";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
] as const;

type SortId = (typeof SORTS)[number]["id"];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.label })),
];

export function ShopClient({
  products,
  initialCategory = "all",
}: {
  products: Product[];
  initialCategory?: Filter;
}) {
  const [cat, setCat] = useState<Filter>(initialCategory);
  const [sort, setSort] = useState<SortId>("featured");

  const list = useMemo(() => {
    let l = cat === "all" ? products : products.filter((p) => p.category === cat);
    l = [...l];
    if (sort === "price-asc") l.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") l.sort((a, b) => b.price - a.price);
    else l.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    return l;
  }, [cat, sort, products]);

  return (
    <section className="wrap py-14 lg:py-20">
      {/* Controls */}
      <div className="flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = cat === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setCat(f.id)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                  active
                    ? "bg-ink text-ivory"
                    : "border border-line text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="sort"
            className="text-[0.72rem] uppercase tracking-[0.14em] text-muted"
          >
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortId)}
            className="cursor-pointer rounded-full border border-line bg-ivory px-4 py-2 text-sm focus:border-ink focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">
        {list.length} piece{list.length === 1 ? "" : "s"}
      </p>

      {/* Grid */}
      {list.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {list.map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 0.06}>
              <ProductCard product={product} priority={i < 4} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-muted">
          No pieces in this category yet — check back soon.
        </p>
      )}
    </section>
  );
}
