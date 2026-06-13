import Link from "next/link";
import { Users } from "lucide-react";
import { prisma } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { naira } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Customer Logbook" };

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
    include: { reviews: { select: { id: true } } },
  });

  // Batch-fetch order data matched by email
  const emails = customers.map((c) => c.email);
  const orders = await prisma.order.findMany({
    where: {
      email: { in: emails },
      status: { not: "cancelled" },
    },
    select: { email: true, total: true, createdAt: true },
  });

  // Build per-email stats
  const statsMap: Record<
    string,
    { count: number; total: number; lastOrder: Date | null }
  > = {};
  for (const o of orders) {
    if (!o.email) continue;
    const key = o.email.toLowerCase();
    if (!statsMap[key]) statsMap[key] = { count: 0, total: 0, lastOrder: null };
    statsMap[key].count++;
    statsMap[key].total += o.total;
    if (!statsMap[key].lastOrder || o.createdAt > statsMap[key].lastOrder!) {
      statsMap[key].lastOrder = o.createdAt;
    }
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">Customer Logbook</h1>
          <p className="mt-1 text-sm text-muted">
            All registered accounts — contact details and order history.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-5 py-3">
          <Users className="h-5 w-5 text-gold" strokeWidth={1.5} />
          <div>
            <p className="font-display text-2xl leading-none">{customers.length}</p>
            <p className="text-[0.68rem] text-muted">Accounts</p>
          </div>
        </div>
      </div>

      {customers.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-line bg-white p-12 text-center text-muted">
          No customers have registered yet.
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-line bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-[0.68rem] uppercase tracking-wider text-muted">
                <th className="px-5 py-3 text-left">Customer</th>
                <th className="px-5 py-3 text-left hidden sm:table-cell">Contact</th>
                <th className="px-5 py-3 text-left hidden md:table-cell">Location</th>
                <th className="px-5 py-3 text-right hidden lg:table-cell">Orders</th>
                <th className="px-5 py-3 text-right hidden lg:table-cell">Total spent</th>
                <th className="px-5 py-3 text-left hidden xl:table-cell">Joined</th>
                <th className="px-5 py-3 text-left"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {customers.map((c) => {
                const stats = statsMap[c.email.toLowerCase()] ?? {
                  count: 0,
                  total: 0,
                  lastOrder: null,
                };
                return (
                  <tr
                    key={c.id}
                    className="hover:bg-cream/40 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-xs text-muted">{c.email}</p>
                      <p className="text-xs text-muted mt-0.5 sm:hidden">
                        {c.phone || "—"}
                      </p>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <p>{c.phone || <span className="text-muted">—</span>}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      {c.address ? (
                        <div>
                          <p className="text-xs leading-snug">{c.address}</p>
                          <p className="text-xs text-muted">
                            {[c.city, c.state].filter(Boolean).join(", ")}
                          </p>
                        </div>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right hidden lg:table-cell">
                      <p className="font-semibold tabular-nums">{stats.count}</p>
                      {stats.lastOrder && (
                        <p className="text-[0.65rem] text-muted">
                          Last: {fmtDate(stats.lastOrder)}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right hidden lg:table-cell">
                      <p
                        className={`font-semibold tabular-nums ${stats.total > 0 ? "text-gold" : "text-muted"}`}
                      >
                        {stats.total > 0 ? naira(stats.total) : "—"}
                      </p>
                    </td>
                    <td className="px-5 py-4 hidden xl:table-cell text-muted text-xs">
                      {fmtDate(c.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/customers/${c.id}`}
                        className="text-xs text-gold hover:underline whitespace-nowrap"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
