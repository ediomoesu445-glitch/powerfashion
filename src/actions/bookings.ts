"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/guard";

export interface CreateBookingInput {
  name: string;
  phone: string;
  service: string;
  date?: string;
  notes?: string;
}

/** Public — called from the bespoke booking form. */
export async function createBooking(input: CreateBookingInput) {
  await prisma.booking.create({
    data: {
      name: input.name,
      phone: input.phone,
      service: input.service,
      date: input.date || null,
      notes: input.notes || null,
    },
  });
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function updateBookingStatus(id: string, fd: FormData) {
  await requireUser();
  await prisma.booking.update({
    where: { id },
    data: { status: String(fd.get("status") || "new") },
  });
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}
