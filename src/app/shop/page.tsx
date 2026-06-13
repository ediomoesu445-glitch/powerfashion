import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopClient } from "@/components/shop/ShopClient";
import { getAllProducts } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/products";
import type { Category } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop PowerFashionEmpire — ready-to-wear, premium fabrics and accessories, delivered across Nigeria.",
};

const validCategories = CATEGORIES.map((c) => c.id);

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initial =
    category && validCategories.includes(category as Category)
      ? (category as Category)
      : "all";

  return (
    <>
      <PageHeader
        eyebrow="The Shop"
        title="The Collection"
        description="Statement ready-to-wear, fabrics by the yard and the finishing pieces — browse everything PowerFashionEmpire, or filter by category."
      />
      <ShopClient products={await getAllProducts()} initialCategory={initial} />
    </>
  );
}
