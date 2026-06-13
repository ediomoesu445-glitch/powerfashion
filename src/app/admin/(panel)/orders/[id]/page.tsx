import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { naira, fmtDateTime } from "@/lib/format";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { updateOrderStatus } from "@/actions/orders";

export const dynamic = "force-dynamic";

const ORDER_STATUSES = ["new", "paid", "shipped", "delivered", "cancelled"];

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });
  if (!order) notFound();

  return (
    <div>
      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" /> Orders
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">{order.ref}</h1>
          <p className="mt-1 text-sm text-muted">{fmtDateTime(order.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-wider text-muted">Status</span>
          <StatusSelect
            action={updateOrderStatus.bind(null, order.id)}
            current={order.status}
            options={ORDER_STATUSES}
          />
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Items */}
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-medium">Item</th>
                <th className="px-5 py-3.5 font-medium">Qty</th>
                <th className="px-5 py-3.5 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {order.items.map((it) => (
                <tr key={it.id}>
                  <td className="px-5 py-4">
                    <p className="font-medium">{it.name}</p>
                    {it.size && (
                      <p className="text-xs text-muted">Size · {it.size}</p>
                    )}
                  </td>
                  <td className="px-5 py-4 tabular-nums">{it.quantity}</td>
                  <td className="px-5 py-4 text-right tabular-nums">
                    {naira(it.price * it.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-line">
                <td className="px-5 py-4 font-medium" colSpan={2}>
                  Total
                </td>
                <td className="px-5 py-4 text-right font-display text-xl">
                  {naira(order.total)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Customer */}
        <aside className="h-fit space-y-4 rounded-2xl border border-line bg-white p-6">
          <div>
            <h2 className="text-xs uppercase tracking-wider text-muted">Customer</h2>
            <p className="mt-2 font-medium">{order.customerName}</p>
            <p className="text-sm text-muted">{order.phone}</p>
            {order.email && <p className="text-sm text-muted">{order.email}</p>}
          </div>
          <div className="border-t border-line pt-4">
            <h2 className="text-xs uppercase tracking-wider text-muted">Delivery</h2>
            <p className="mt-2 text-sm">{order.address}</p>
            <p className="text-sm text-muted">
              {order.city}, {order.state}
            </p>
          </div>
          <div className="border-t border-line pt-4">
            <h2 className="text-xs uppercase tracking-wider text-muted">Payment</h2>
            <p className="mt-2 text-sm capitalize">{order.paymentMethod}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
