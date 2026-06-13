import Link from "next/link";
import { prisma } from "@/lib/db";
import { naira, fmtDate } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Customer Analytics" };

type Period = "week" | "month" | "year" | "all";

function periodLabel(p: Period) {
  return { week: "This week", month: "This month", year: "This year", all: "All time" }[p];
}

function periodStart(p: Period): Date | null {
  const now = new Date();
  if (p === "week") return new Date(now.getTime() - 7 * 86400_000);
  if (p === "month") return new Date(now.getTime() - 30 * 86400_000);
  if (p === "year") return new Date(now.getTime() - 365 * 86400_000);
  return null;
}

const MEDALS = ["🥇", "🥈", "🥉"];
const MEDAL_LABELS = ["Gold patron", "Silver patron", "Bronze patron"];

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const { period: rawPeriod } = await searchParams;
  const period: Period =
    rawPeriod === "month" || rawPeriod === "year" || rawPeriod === "all"
      ? rawPeriod
      : "week";

  const since = periodStart(period);

  const customers = await prisma.customer.findMany({
    select: { id: true, name: true, email: true, city: true, state: true, createdAt: true },
  });

  const emails = customers.map((c) => c.email).filter(Boolean);

  const orders = await prisma.order.findMany({
    where: {
      email: { in: emails },
      status: { not: "cancelled" },
      ...(since ? { createdAt: { gte: since } } : {}),
    },
    select: { email: true, total: true, createdAt: true, ref: true },
  });

  // Aggregate per customer
  type CustomerStat = {
    id: string;
    name: string;
    email: string;
    location: string;
    orderCount: number;
    totalSpend: number;
    lastOrder: Date | null;
    joinedAt: Date;
  };

  const emailToCustomer: Record<string, (typeof customers)[0]> = {};
  for (const c of customers) emailToCustomer[c.email.toLowerCase()] = c;

  const statsMap: Record<string, { orderCount: number; totalSpend: number; lastOrder: Date | null }> = {};
  for (const o of orders) {
    if (!o.email) continue;
    const key = o.email.toLowerCase();
    if (!statsMap[key]) statsMap[key] = { orderCount: 0, totalSpend: 0, lastOrder: null };
    statsMap[key].orderCount++;
    statsMap[key].totalSpend += o.total;
    if (!statsMap[key].lastOrder || o.createdAt > statsMap[key].lastOrder!) {
      statsMap[key].lastOrder = o.createdAt;
    }
  }

  const ranked: CustomerStat[] = customers
    .map((c) => {
      const s = statsMap[c.email.toLowerCase()] ?? { orderCount: 0, totalSpend: 0, lastOrder: null };
      return {
        id: c.id,
        name: c.name,
        email: c.email,
        location: [c.city, c.state].filter(Boolean).join(", "),
        orderCount: s.orderCount,
        totalSpend: s.totalSpend,
        lastOrder: s.lastOrder,
        joinedAt: c.createdAt,
      };
    })
    .filter((c) => c.totalSpend > 0)
    .sort((a, b) => b.totalSpend - a.totalSpend);

  const topSpend = ranked[0]?.totalSpend ?? 1;
  const totalRevenue = ranked.reduce((s, c) => s + c.totalSpend, 0);
  const totalOrders = ranked.reduce((s, c) => s + c.orderCount, 0);
  const avgSpend = ranked.length > 0 ? totalRevenue / ranked.length : 0;

  // All-time totals for comparison header
  const [allTimeRevenue, totalCustomers] = await Promise.all([
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: "cancelled" } },
    }),
    prisma.customer.count(),
  ]);

  const PERIODS: Period[] = ["week", "month", "year", "all"];

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">Customer Analytics</h1>
          <p className="mt-1 text-sm text-muted">
            Patronage intelligence — identify your most loyal customers.
          </p>
        </div>
        {/* Period tabs */}
        <div className="flex rounded-xl border border-line bg-white p-1 gap-1">
          {PERIODS.map((p) => (
            <Link
              key={p}
              href={`/admin/analytics?period=${p}`}
              className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                period === p
                  ? "bg-ink text-ivory"
                  : "text-muted hover:text-ink"
              }`}
            >
              {p === "week" ? "Week" : p === "month" ? "Month" : p === "year" ? "Year" : "All time"}
            </Link>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
        {[
          {
            label: `Revenue (${periodLabel(period).toLowerCase()})`,
            value: naira(totalRevenue),
            sub: `of ${naira(allTimeRevenue._sum.total ?? 0)} all time`,
          },
          {
            label: `Orders (${periodLabel(period).toLowerCase()})`,
            value: String(totalOrders),
            sub: `from ${ranked.length} customers`,
          },
          {
            label: "Avg. spend per customer",
            value: naira(Math.round(avgSpend)),
            sub: periodLabel(period),
          },
          {
            label: "Total accounts",
            value: String(totalCustomers),
            sub: "registered customers",
          },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[0.65rem] uppercase tracking-wider text-muted">{s.label}</p>
            <p className="mt-2 font-display text-2xl sm:text-3xl">{s.value}</p>
            <p className="mt-0.5 text-[0.65rem] text-muted">{s.sub}</p>
          </div>
        ))}
      </div>

      {ranked.length === 0 ? (
        <div className="rounded-2xl border border-line bg-white p-12 text-center">
          <p className="font-display text-2xl mb-2">No order data</p>
          <p className="text-sm text-muted">
            No registered customers have orders matched for{" "}
            {periodLabel(period).toLowerCase()}.
            <br />
            Orders are matched by email address.
          </p>
        </div>
      ) : (
        <>
          {/* Top 3 podium */}
          {ranked.slice(0, 3).length > 0 && (
            <section className="mb-8">
              <h2 className="font-display text-xl mb-4">
                {period === "all" ? "All-time" : periodLabel(period)} Top Patrons
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {ranked.slice(0, 3).map((c, i) => (
                  <Link
                    key={c.id}
                    href={`/admin/customers/${c.id}`}
                    className={`group relative rounded-2xl border p-6 transition-all hover:shadow-lg ${
                      i === 0
                        ? "border-yellow-300 bg-gradient-to-br from-yellow-50 to-amber-50"
                        : i === 1
                          ? "border-slate-300 bg-gradient-to-br from-slate-50 to-gray-50"
                          : "border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50/40"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-3xl">{MEDALS[i]}</span>
                      <span
                        className={`text-[0.6rem] font-semibold uppercase tracking-wider px-2 py-1 rounded-full ${
                          i === 0
                            ? "bg-yellow-200 text-yellow-800"
                            : i === 1
                              ? "bg-slate-200 text-slate-700"
                              : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {MEDAL_LABELS[i]}
                      </span>
                    </div>
                    <p className="font-display text-xl leading-tight">{c.name}</p>
                    <p className="text-xs text-muted mt-0.5">{c.email}</p>
                    {c.location && (
                      <p className="text-xs text-muted">{c.location}</p>
                    )}
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="font-display text-2xl text-gold">
                          {naira(c.totalSpend)}
                        </p>
                        <p className="text-[0.65rem] text-muted">
                          {c.orderCount} {c.orderCount === 1 ? "order" : "orders"}
                        </p>
                      </div>
                      {c.lastOrder && (
                        <p className="text-[0.65rem] text-muted">
                          Last: {fmtDate(c.lastOrder)}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Full leaderboard with bar chart */}
          <section>
            <h2 className="font-display text-xl mb-4">Full Leaderboard</h2>
            <div className="rounded-2xl border border-line bg-white overflow-hidden">
              <div className="divide-y divide-line">
                {ranked.map((c, i) => {
                  const pct = Math.max(4, Math.round((c.totalSpend / topSpend) * 100));
                  return (
                    <Link
                      key={c.id}
                      href={`/admin/customers/${c.id}`}
                      className="flex items-center gap-4 px-5 py-4 hover:bg-cream/40 transition-colors"
                    >
                      {/* Rank */}
                      <span
                        className={`w-8 text-center text-sm font-bold flex-none ${
                          i === 0
                            ? "text-yellow-600"
                            : i === 1
                              ? "text-slate-500"
                              : i === 2
                                ? "text-orange-600"
                                : "text-muted"
                        }`}
                      >
                        {i < 3 ? MEDALS[i] : `#${i + 1}`}
                      </span>

                      {/* Name + bar */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3 mb-1">
                          <p className="font-medium text-sm truncate">{c.name}</p>
                          <p className="font-semibold text-sm text-gold tabular-nums flex-none">
                            {naira(c.totalSpend)}
                          </p>
                        </div>
                        <div className="h-1.5 rounded-full bg-cream overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              i === 0
                                ? "bg-gold"
                                : i === 1
                                  ? "bg-slate-400"
                                  : i === 2
                                    ? "bg-amber-500"
                                    : "bg-gold/40"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="text-[0.65rem] text-muted mt-1">
                          {c.orderCount} {c.orderCount === 1 ? "order" : "orders"}
                          {c.location && ` · ${c.location}`}
                          {c.lastOrder && ` · Last order ${fmtDate(c.lastOrder)}`}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Inactive customers — registered but no orders in period */}
          {(() => {
            const inactive = customers.filter(
              (c) => !statsMap[c.email.toLowerCase()]
            );
            if (inactive.length === 0) return null;
            return (
              <section className="mt-8 rounded-2xl border border-line bg-white p-6">
                <h2 className="font-display text-lg mb-1">
                  Inactive this period
                  <span className="ml-2 font-sans text-sm font-normal text-muted">
                    ({inactive.length})
                  </span>
                </h2>
                <p className="text-xs text-muted mb-4">
                  Registered customers with no matched orders {periodLabel(period).toLowerCase()}.
                  Consider reaching out.
                </p>
                <div className="flex flex-wrap gap-2">
                  {inactive.map((c) => (
                    <Link
                      key={c.id}
                      href={`/admin/customers/${c.id}`}
                      className="rounded-full border border-line bg-cream px-3 py-1.5 text-xs hover:border-ink transition-colors"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}
        </>
      )}
    </div>
  );
}
