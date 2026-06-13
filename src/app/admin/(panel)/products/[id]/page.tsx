import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { ProductForm } from "@/components/admin/ProductForm";
import { updateProduct } from "@/actions/products";

export const dynamic = "force-dynamic";

function parseArr(s: string): string[] {
  try {
    const v = JSON.parse(s);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await prisma.product.findUnique({ where: { id } });
  if (!p) notFound();

  const defaults = {
    name: p.name,
    price: p.price,
    category: p.category,
    tag: p.tag ?? "",
    description: p.description,
    details: parseArr(p.details).join("\n"),
    sizes: parseArr(p.sizes).join(", "),
    image: p.image ?? "",
    stock: p.stock,
    featured: p.featured,
    active: p.active,
  };

  return (
    <div>
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" /> Products
      </Link>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl">{p.name}</h1>
      <div className="mt-8">
        <ProductForm
          action={updateProduct.bind(null, id)}
          defaults={defaults}
          submitLabel="Save changes"
        />
      </div>
    </div>
  );
}
