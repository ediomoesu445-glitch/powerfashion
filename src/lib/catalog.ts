import { prisma } from "./db";
import type { Category, Product } from "./types";

type ProductRow = NonNullable<
  Awaited<ReturnType<typeof prisma.product.findFirst>>
>;

function safeArr(s: string): string[] {
  try {
    const v = JSON.parse(s);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}

function toProduct(row: ProductRow): Product {
  const sizes = safeArr(row.sizes);
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    price: row.price,
    category: row.category as Category,
    categoryLabel: row.categoryLabel,
    tag: row.tag ?? undefined,
    image: row.image ?? undefined,
    description: row.description,
    details: safeArr(row.details),
    sizes: sizes.length ? sizes : undefined,
    featured: row.featured,
  };
}

export async function getAllProducts(): Promise<Product[]> {
  const rows = await prisma.product.findMany({
    where: { active: true },
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const row = await prisma.product.findFirst({ where: { slug, active: true } });
  return row ? toProduct(row) : null;
}

export async function getFeatured(n = 6): Promise<Product[]> {
  const rows = await prisma.product.findMany({
    where: { active: true, featured: true },
    take: n,
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toProduct);
}

export async function getByCategory(cat: Category): Promise<Product[]> {
  const rows = await prisma.product.findMany({
    where: { active: true, category: cat },
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toProduct);
}

export async function getRelated(p: Product, n = 4): Promise<Product[]> {
  const rows = await prisma.product.findMany({
    where: { active: true, category: p.category, slug: { not: p.slug } },
    take: n,
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toProduct);
}

export interface CollectionView {
  id: string;
  slug: string;
  name: string;
  season: string;
  blurb: string;
  cover?: string;
  variant: string;
}

export async function getCollections(): Promise<CollectionView[]> {
  const rows = await prisma.collection.findMany({ orderBy: { sortOrder: "asc" } });
  return rows.map((r) => ({
    id: r.slug,
    slug: r.slug,
    name: r.name,
    season: r.season,
    blurb: r.blurb,
    cover: r.cover ?? undefined,
    variant: r.variant,
  }));
}
