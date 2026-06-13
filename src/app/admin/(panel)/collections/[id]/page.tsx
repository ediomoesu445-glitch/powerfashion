import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { CollectionForm } from "@/components/admin/CollectionForm";
import { updateCollection } from "@/actions/collections";

export const dynamic = "force-dynamic";

export default async function EditCollectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const c = await prisma.collection.findUnique({ where: { id } });
  if (!c) notFound();

  return (
    <div>
      <Link
        href="/admin/collections"
        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" /> Collections
      </Link>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl">{c.name}</h1>
      <div className="mt-8">
        <CollectionForm
          action={updateCollection.bind(null, id)}
          defaults={{
            name: c.name,
            season: c.season,
            blurb: c.blurb,
            cover: c.cover ?? undefined,
            variant: c.variant,
            sortOrder: c.sortOrder,
          }}
          submitLabel="Save changes"
        />
      </div>
    </div>
  );
}
