import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyFlutterwaveWebhook } from "@/lib/flutterwave";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {
  const signature = req.headers.get("verif-hash") ?? "";

  if (!verifyFlutterwaveWebhook(signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: { event: string; data: { tx_ref: string; status: string } };
  try {
    event = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (event.event === "charge.completed" && event.data?.status === "successful") {
    const ref = event.data.tx_ref;
    await prisma.order.updateMany({
      where: { ref, status: { not: "paid" } },
      data: { status: "paid" },
    });
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
  }

  return NextResponse.json({ received: true });
}
