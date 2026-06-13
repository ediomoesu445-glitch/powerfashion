import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { flutterwaveVerify } from "@/lib/flutterwave";
import { revalidatePath } from "next/cache";

export async function GET(req: Request) {
  const { searchParams, origin } = new URL(req.url);
  const status = searchParams.get("status");
  const txRef = searchParams.get("tx_ref") ?? "";
  const transactionId = searchParams.get("transaction_id") ?? "";

  if (!txRef) {
    return NextResponse.redirect(`${origin}/payment/failed?reason=missing_reference`);
  }

  if (status !== "successful") {
    await prisma.order
      .update({ where: { ref: txRef }, data: { status: "cancelled" } })
      .catch(() => {/* ignore */});
    return NextResponse.redirect(`${origin}/payment/failed?ref=${txRef}`);
  }

  try {
    const result = await flutterwaveVerify(transactionId);

    if (
      result.status === "success" &&
      result.data?.status === "successful" &&
      result.data.tx_ref === txRef
    ) {
      await prisma.order.update({
        where: { ref: txRef },
        data: { status: "paid" },
      });
      revalidatePath("/admin/orders");
      revalidatePath("/admin");
      return NextResponse.redirect(`${origin}/payment/success?ref=${txRef}`);
    } else {
      return NextResponse.redirect(`${origin}/payment/failed?ref=${txRef}`);
    }
  } catch {
    return NextResponse.redirect(`${origin}/payment/failed?ref=${txRef}`);
  }
}
