import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { flutterwaveInit } from "@/lib/flutterwave";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, address, city, state, total, items } = body;

    if (!name || !phone || !address || !city || !state || !total || !items?.length) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const resolvedEmail = email?.trim() || `${phone.replace(/\D/g, "")}@powerfashion.ng`;

    const ref = `PFE-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    await prisma.order.create({
      data: {
        ref,
        customerName: name,
        phone,
        email: email || null,
        address,
        city,
        state,
        paymentMethod: "flutterwave",
        status: "pending",
        total,
        items: {
          create: items.map((i: { productId?: string; name: string; price: number; size?: string; quantity: number }) => ({
            productId: i.productId ?? null,
            name: i.name,
            price: i.price,
            size: i.size ?? null,
            quantity: i.quantity,
          })),
        },
      },
    });

    const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
    const { link } = await flutterwaveInit({
      txRef: ref,
      amount: total,
      email: resolvedEmail,
      phone,
      name,
      redirectUrl: `${baseUrl}/api/payment/flutterwave/verify`,
    });

    return NextResponse.json({ url: link });
  } catch (err) {
    console.error("[flutterwave/init]", err);
    return NextResponse.json({ error: "Payment initialisation failed. Please try again." }, { status: 500 });
  }
}
