import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { CollectionForm } from "@/components/admin/CollectionForm";
import { createCollection } from "@/actions/collections";

export default function NewCollectionPage() {
  return (
    <div>
      <Link
        href="/admin/collections"
        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" /> Collections
      </Link>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl">New collection</h1>
      <div className="mt-8">
        <CollectionForm action={createCollection} submitLabel="Create collection" />
      </div>
    </div>
  );
}
