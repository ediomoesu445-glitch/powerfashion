import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyPaystackSignature } from "@/lib/paystack";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {
  const signature = req.headers.get("x-paystack-signature") ?? "";
  const rawBody = await req.text();

  if (!verifyPaystackSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: { event: string; data: { reference: string; status: string } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (event.event === "charge.success" && event.data?.status === "success") {
    const ref = event.data.reference;
    await prisma.order.updateMany({
      where: { ref, status: { not: "paid" } },
      data: { status: "paid" },
    });
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
  }

  return NextResponse.json({ received: true });
}
