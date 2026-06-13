import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { paystackVerify } from "@/lib/paystack";
import { revalidatePath } from "next/cache";

export async function GET(req: Request) {
  const { searchParams, origin } = new URL(req.url);
  const reference = searchParams.get("reference") ?? searchParams.get("trxref") ?? "";

  if (!reference) {
    return NextResponse.redirect(`${origin}/payment/failed?reason=missing_reference`);
  }

  try {
    const result = await paystackVerify(reference);

    if (result.status && result.data?.status === "success") {
      await prisma.order.update({
        where: { ref: reference },
        data: { status: "paid" },
      });
      revalidatePath("/admin/orders");
      revalidatePath("/admin");
      return NextResponse.redirect(`${origin}/payment/success?ref=${reference}`);
    } else {
      await prisma.order
        .update({ where: { ref: reference }, data: { status: "cancelled" } })
        .catch(() => {/* order may not exist */});
      return NextResponse.redirect(`${origin}/payment/failed?ref=${reference}`);
    }
  } catch {
    return NextResponse.redirect(`${origin}/payment/failed?ref=${reference}`);
  }
}
