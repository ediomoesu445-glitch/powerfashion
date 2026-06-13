import Link from "next/link";
import { prisma } from "@/lib/db";
import { naira, fmtDate } from "@/lib/format";
import { StatusBadge } from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

export default async function OrdersAdmin() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { items: true } } },
  });

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Orders</h1>
      <p className="mt-1 text-sm text-muted">{orders.length} orders.</p>

      {orders.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-line bg-white p-10 text-center text-muted">
          No orders yet. Orders placed at checkout will appear here.
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-medium">Ref</th>
                <th className="px-5 py-3.5 font-medium">Customer</th>
                <th className="px-5 py-3.5 font-medium">Date</th>
                <th className="px-5 py-3.5 font-medium">Items</th>
                <th className="px-5 py-3.5 font-medium">Total</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-ivory-deep/40">
                  <td className="px-5 py-4">
                    <Link href={`/admin/orders/${o.id}`} className="font-medium hover:text-gold">
                      {o.ref}
                    </Link>
                  </td>
                  <td className="px-5 py-4">
                    <p>{o.customerName}</p>
                    <p className="text-xs text-muted">{o.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-muted">{fmtDate(o.createdAt)}</td>
                  <td className="px-5 py-4 tabular-nums">{o._count.items}</td>
                  <td className="px-5 py-4 tabular-nums">{naira(o.total)}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
