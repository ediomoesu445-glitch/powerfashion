"use client";

import Link from "next/link";
import { SubmitButton } from "./SubmitButton";
import { ImageUploadField } from "./ImageUploadField";

const field =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

export interface ProductDefaults {
  name?: string;
  price?: number;
  category?: string;
  tag?: string;
  description?: string;
  details?: string;
  sizes?: string;
  image?: string;
  stock?: number;
  featured?: boolean;
  active?: boolean;
}

export function ProductForm({
  action,
  defaults = {},
  submitLabel = "Save product",
}: {
  action: (fd: FormData) => void | Promise<void>;
  defaults?: ProductDefaults;
  submitLabel?: string;
}) {
  const d = defaults;
  return (
    <form action={action} className="space-y-6">
      <div className="space-y-5 rounded-2xl border border-line bg-white p-6">
        <div>
          <label htmlFor="name" className={labelCls}>
            Product name
          </label>
          <input id="name" name="name" required defaultValue={d.name} className={field} />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="price" className={labelCls}>
              Price (₦)
            </label>
            <input id="price" name="price" type="number" min="0" required defaultValue={d.price} className={field} />
          </div>
          <div>
            <label htmlFor="stock" className={labelCls}>
              Stock
            </label>
            <input id="stock" name="stock" type="number" min="0" defaultValue={d.stock ?? 0} className={field} />
          </div>
          <div>
            <label htmlFor="category" className={labelCls}>
              Category
            </label>
            <select id="category" name="category" defaultValue={d.category ?? "ready-to-wear"} className={`${field} cursor-pointer`}>
              <option value="ready-to-wear">Ready-to-Wear</option>
              <option value="fabrics">Fabrics</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="tag" className={labelCls}>
            Badge <span className="text-muted">(optional — e.g. New, Bestseller)</span>
          </label>
          <input id="tag" name="tag" defaultValue={d.tag} className={field} />
        </div>

        <div>
          <label htmlFor="description" className={labelCls}>
            Description
          </label>
          <textarea id="description" name="description" rows={4} required defaultValue={d.description} className={`${field} resize-none`} />
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-line bg-white p-6">
        <div>
          <label htmlFor="details" className={labelCls}>
            Details <span className="text-muted">(one per line)</span>
          </label>
          <textarea id="details" name="details" rows={4} defaultValue={d.details} placeholder={"Premium fabric\nHand-finished\nDry clean only"} className={`${field} resize-none`} />
        </div>
        <div>
          <label htmlFor="sizes" className={labelCls}>
            Sizes <span className="text-muted">(comma separated)</span>
          </label>
          <input id="sizes" name="sizes" defaultValue={d.sizes} placeholder="S, M, L, XL, Tailored" className={field} />
        </div>
        <div>
          <span className={labelCls}>
            Product image{" "}
            <span className="text-muted">(optional — upload or paste a URL)</span>
          </span>
          <ImageUploadField defaultValue={d.image} />
        </div>
        <div className="flex flex-wrap gap-6 pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" name="featured" defaultChecked={d.featured ?? false} className="h-4 w-4 cursor-pointer accent-ink" />
            Featured on homepage
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" name="active" defaultChecked={d.active ?? true} className="h-4 w-4 cursor-pointer accent-ink" />
            Active (visible in shop)
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton className="cursor-pointer rounded-full bg-ink px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60">
          {submitLabel}
        </SubmitButton>
        <Link href="/admin/products" className="rounded-full border border-line px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-cream">
          Cancel
        </Link>
      </div>
    </form>
  );
}
