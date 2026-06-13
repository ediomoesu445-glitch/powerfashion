"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/guard";
import { notifyNewCollection } from "@/lib/mailer";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parse(fd: FormData) {
  return {
    name: String(fd.get("name") || "").trim(),
    season: String(fd.get("season") || "").trim(),
    blurb: String(fd.get("blurb") || "").trim(),
    cover: String(fd.get("image") || "").trim() || null,
    variant: String(fd.get("variant") || "editorial"),
    sortOrder: parseInt(String(fd.get("sortOrder") || "0"), 10) || 0,
  };
}

function revalidateAll() {
  revalidatePath("/admin/collections");
  revalidatePath("/collections");
  revalidatePath("/");
}

export async function createCollection(fd: FormData) {
  await requireUser();
  const data = parse(fd);
  const base = slugify(data.name) || `collection-${Date.now()}`;
  let slug = base;
  let i = 1;
  while (await prisma.collection.findUnique({ where: { slug } })) {
    slug = `${base}-${i++}`;
  }
  await prisma.collection.create({ data: { ...data, slug } });

  prisma.customer
    .findMany({ where: { notifyNew: true }, select: { email: true } })
    .then((rows) => notifyNewCollection(rows.map((r) => r.email), data.name, data.season, slug))
    .catch((e) => console.error("[notify] collection:", e));

  revalidateAll();
  redirect("/admin/collections");
}

export async function updateCollection(id: string, fd: FormData) {
  await requireUser();
  await prisma.collection.update({ where: { id }, data: parse(fd) });
  revalidateAll();
  redirect("/admin/collections");
}

export async function deleteCollection(id: string) {
  await requireUser();
  await prisma.collection.delete({ where: { id } });
  revalidateAll();
}
