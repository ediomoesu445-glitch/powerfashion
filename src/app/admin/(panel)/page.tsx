import Link from "next/link";
import {
  CalendarCheck,
  MessageSquare,
  Receipt,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { naira } from "@/lib/format";
import { StatusBadge } from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

function fmtDate(d: Date) {
  return new Date(d).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminDashboard() {
  const [
    products,
    totalOrders,
    newOrders,
    newBookings,
    newInquiries,
    revenueAgg,
    recentOrders,
    recentBookings,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.count({ where: { status: "new" } }),
    prisma.booking.count({ where: { status: "new" } }),
    prisma.inquiry.count({ where: { status: "new" } }),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: "cancelled" } },
    }),
    prisma.order.findMany({ take: 5, orderBy: { createdAt: "desc" } }),
    prisma.booking.findMany({ take: 5, orderBy: { createdAt: "desc" } }),
  ]);

  const revenue = revenueAgg._sum.total ?? 0;

  const stats = [
    { label: "Revenue", value: naira(revenue), icon: TrendingUp, href: "/admin/orders" },
    { label: "Orders", value: String(totalOrders), sub: `${newOrders} new`, icon: Receipt, href: "/admin/orders" },
    { label: "Products", value: String(products), icon: ShoppingBag, href: "/admin/products" },
    { label: "New bookings", value: String(newBookings), icon: CalendarCheck, href: "/admin/bookings" },
    { label: "New inquiries", value: String(newInquiries), icon: MessageSquare, href: "/admin/inquiries" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Welcome back to PowerFashionEmpire.</p>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="group rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink/30"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.14em] text-muted">
                {s.label}
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-gold">
                <s.icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
            </div>
            <p className="mt-3 font-display text-3xl">{s.value}</p>
            {s.sub && <p className="mt-0.5 text-xs text-gold">{s.sub}</p>}
          </Link>
        ))}
      </div>

      {/* Recent */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl">Recent orders</h2>
            <Link href="/admin/orders" className="text-xs uppercase tracking-wider text-gold hover:underline">
              View all
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="mt-6 text-sm text-muted">No orders yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {recentOrders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <Link href={`/admin/orders/${o.id}`} className="font-medium hover:text-gold">
                      {o.ref}
                    </Link>
                    <p className="truncate text-xs text-muted">
                      {o.customerName} · {fmtDate(o.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={o.status} />
                    <span className="text-sm tabular-nums">{naira(o.total)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl">Recent bookings</h2>
            <Link href="/admin/bookings" className="text-xs uppercase tracking-wider text-gold hover:underline">
              View all
            </Link>
          </div>
          {recentBookings.length === 0 ? (
            <p className="mt-6 text-sm text-muted">No bookings yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {recentBookings.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{b.name}</p>
                    <p className="truncate text-xs text-muted">
                      {b.service} · {fmtDate(b.createdAt)}
                    </p>
                  </div>
                  <StatusBadge status={b.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
