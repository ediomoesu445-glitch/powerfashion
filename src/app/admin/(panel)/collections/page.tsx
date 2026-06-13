import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { deleteCollection } from "@/actions/collections";
import { DeleteForm } from "@/components/admin/DeleteForm";

export const dynamic = "force-dynamic";

export default async function CollectionsAdmin() {
  const collections = await prisma.collection.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">Collections</h1>
          <p className="mt-1 text-sm text-muted">{collections.length} lookbook collections.</p>
        </div>
        <Link
          href="/admin/collections/new"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
        >
          <Plus className="h-4 w-4" /> New collection
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <th className="px-5 py-3.5 font-medium">Collection</th>
              <th className="px-5 py-3.5 font-medium">Season</th>
              <th className="px-5 py-3.5 font-medium">Style</th>
              <th className="px-5 py-3.5 font-medium">Order</th>
              <th className="px-5 py-3.5 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {collections.map((c) => (
              <tr key={c.id} className="hover:bg-ivory-deep/40">
                <td className="px-5 py-4">
                  <p className="font-medium">{c.name}</p>
                  <p className="max-w-md truncate text-xs text-muted">{c.blurb}</p>
                </td>
                <td className="px-5 py-4 text-muted">{c.season}</td>
                <td className="px-5 py-4 capitalize text-muted">{c.variant}</td>
                <td className="px-5 py-4 tabular-nums">{c.sortOrder}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/collections/${c.id}`}
                      aria-label={`Edit ${c.name}`}
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-cream hover:text-ink"
                    >
                      <Pencil className="h-4 w-4" strokeWidth={1.7} />
                    </Link>
                    <DeleteForm
                      action={deleteCollection.bind(null, c.id)}
                      message={`Delete "${c.name}"?`}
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
