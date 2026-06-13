"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getCustomerSession } from "@/lib/customer-auth";
import { requireUser } from "@/lib/guard";

export async function submitReview(
  _prev: { error?: string; ok?: boolean } | null,
  fd: FormData,
): Promise<{ error?: string; ok?: boolean }> {
  const session = await getCustomerSession();
  if (!session) return { error: "Please sign in to leave a review." };

  const productId = String(fd.get("productId") || "");
  const productSlug = String(fd.get("productSlug") || "");
  const rating = Number(fd.get("rating") || 0);
  const body = String(fd.get("body") || "").trim();

  if (!productId) return { error: "Invalid product." };
  if (!rating || rating < 1 || rating > 5)
    return { error: "Please select a star rating." };
  if (body.length < 10)
    return { error: "Please write at least 10 characters." };
  if (body.length > 1000) return { error: "Review is too long (max 1000 chars)." };

  const existing = await prisma.review.findUnique({
    where: { customerId_productId: { customerId: session.id, productId } },
  });
  if (existing) return { error: "You've already reviewed this product." };

  await prisma.review.create({
    data: { customerId: session.id, productId, rating, body },
  });

  revalidatePath(`/shop/${productSlug}`);
  return { ok: true };
}

export async function approveReview(id: string) {
  await requireUser();
  await prisma.review.update({ where: { id }, data: { approved: true } });
  revalidatePath("/admin/reviews");
}

export async function rejectReview(id: string) {
  await requireUser();
  await prisma.review.delete({ where: { id } });
  revalidatePath("/admin/reviews");
}
