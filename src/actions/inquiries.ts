"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/guard";

export interface CreateInquiryInput {
  name: string;
  email?: string;
  message: string;
}

/** Public — called from the contact form. */
export async function createInquiry(input: CreateInquiryInput) {
  await prisma.inquiry.create({
    data: {
      name: input.name,
      email: input.email || null,
      message: input.message,
    },
  });
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
}

export async function updateInquiryStatus(id: string, fd: FormData) {
  await requireUser();
  await prisma.inquiry.update({
    where: { id },
    data: { status: String(fd.get("status") || "new") },
  });
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
}
