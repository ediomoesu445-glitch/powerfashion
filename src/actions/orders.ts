"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/guard";

export interface CreateOrderInput {
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  paymentMethod: string;
  total: number;
  items: {
    productId?: string;
    name: string;
    price: number;
    size?: string;
    quantity: number;
  }[];
}

/** Public — called from checkout. Persists the order, returns its reference. */
export async function createOrder(
  input: CreateOrderInput,
): Promise<{ ref: string }> {
  const ref = `PF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  await prisma.order.create({
    data: {
      ref,
      customerName: input.customerName,
      phone: input.phone,
      email: input.email || null,
      address: input.address,
      city: input.city,
      state: input.state,
      paymentMethod: input.paymentMethod,
      total: input.total,
      status: "new",
      items: {
        create: input.items.map((i) => ({
          productId: i.productId ?? null,
          name: i.name,
          price: i.price,
          size: i.size ?? null,
          quantity: i.quantity,
        })),
      },
    },
  });
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  return { ref };
}

export async function updateOrderStatus(id: string, fd: FormData) {
  await requireUser();
  await prisma.order.update({
    where: { id },
    data: { status: String(fd.get("status") || "new") },
  });
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin");
}
