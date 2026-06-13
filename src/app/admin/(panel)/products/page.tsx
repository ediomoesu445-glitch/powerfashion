import Link from "next/link";
import { Pencil, Plus, Star } from "lucide-react";
import { prisma } from "@/lib/db";
import { naira } from "@/lib/format";
import { deleteProduct } from "@/actions/products";
import { DeleteForm } from "@/components/admin/DeleteForm";

export const dynamic = "force-dynamic";

export default async function ProductsAdmin() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">Products</h1>
          <p className="mt-1 text-sm text-muted">{products.length} products in your catalogue.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
        >
          <Plus className="h-4 w-4" /> New product
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <th className="px-5 py-3.5 font-medium">Product</th>
              <th className="px-5 py-3.5 font-medium">Category</th>
              <th className="px-5 py-3.5 font-medium">Price</th>
              <th className="px-5 py-3.5 font-medium">Stock</th>
              <th className="px-5 py-3.5 font-medium">Status</th>
              <th className="px-5 py-3.5 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-ivory-deep/40">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    {p.featured && <Star className="h-3.5 w-3.5 fill-gold text-gold" />}
                    <span className="font-medium">{p.name}</span>
                  </div>
                  <span className="text-xs text-muted">/{p.slug}</span>
                </td>
                <td className="px-5 py-4 text-muted">{p.categoryLabel}</td>
                <td className="px-5 py-4 tabular-nums">{naira(p.price)}</td>
                <td className="px-5 py-4 tabular-nums">{p.stock}</td>
                <td className="px-5 py-4">
                  {p.active ? (
                    <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-muted">
                      Hidden
                    </span>
                  )}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/products/${p.id}`}
                      aria-label={`Edit ${p.name}`}
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-cream hover:text-ink"
                    >
                      <Pencil className="h-4 w-4" strokeWidth={1.7} />
                    </Link>
                    <DeleteForm
                      action={deleteProduct.bind(null, p.id)}
                      message={`Delete "${p.name}"?`}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
