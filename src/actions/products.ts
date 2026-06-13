"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/guard";
import { notifyNewProduct } from "@/lib/mailer";

const CATEGORY_LABELS: Record<string, string> = {
  "ready-to-wear": "Ready-to-Wear",
  fabrics: "Fabrics",
  accessories: "Accessories",
};

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parse(fd: FormData) {
  const name = String(fd.get("name") || "").trim();
  const category = String(fd.get("category") || "ready-to-wear");
  const details = String(fd.get("details") || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const sizes = String(fd.get("sizes") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    name,
    price: parseInt(String(fd.get("price") || "0"), 10) || 0,
    category,
    categoryLabel: CATEGORY_LABELS[category] ?? "Ready-to-Wear",
    tag: String(fd.get("tag") || "").trim() || null,
    description: String(fd.get("description") || "").trim(),
    image: String(fd.get("image") || "").trim() || null,
    stock: parseInt(String(fd.get("stock") || "0"), 10) || 0,
    featured: fd.get("featured") === "on",
    active: fd.get("active") === "on",
    details: JSON.stringify(details),
    sizes: JSON.stringify(sizes),
  };
}

function revalidateStore() {
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
}

export async function createProduct(fd: FormData) {
  await requireUser();
  const data = parse(fd);
  const base = slugify(data.name) || `product-${Date.now()}`;
  let slug = base;
  let i = 1;
  while (await prisma.product.findUnique({ where: { slug } })) {
    slug = `${base}-${i++}`;
  }
  await prisma.product.create({ data: { ...data, slug } });

  if (data.active) {
    prisma.customer
      .findMany({ where: { notifyNew: true }, select: { email: true } })
      .then((rows) => notifyNewProduct(rows.map((r) => r.email), data.name, slug, data.price))
      .catch((e) => console.error("[notify] product:", e));
  }

  revalidateStore();
  redirect("/admin/products");
}

export async function updateProduct(id: string, fd: FormData) {
  await requireUser();
  const data = parse(fd);
  await prisma.product.update({ where: { id }, data });
  revalidateStore();
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  await requireUser();
  await prisma.product.delete({ where: { id } });
  revalidateStore();
}
