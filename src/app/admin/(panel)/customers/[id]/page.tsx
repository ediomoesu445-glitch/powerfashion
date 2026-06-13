import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Bell, Mail, MapPin, Phone, Star } from "lucide-react";
import { prisma } from "@/lib/db";
import { fmtDate, fmtDateTime, naira } from "@/lib/format";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { StarDisplay } from "@/components/reviews/StarPicker";

export const dynamic = "force-dynamic";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      reviews: {
        orderBy: { createdAt: "desc" },
        include: { customer: { select: { name: true } } },
      },
    },
  });
  if (!customer) notFound();

  const orders = await prisma.order.findMany({
    where: { email: customer.email, status: { not: "cancelled" } },
    orderBy: { createdAt: "desc" },
    include: { items: { select: { name: true, quantity: true, price: true, size: true } } },
  });

  const totalSpend = orders.reduce((s, o) => s + o.total, 0);

  const productIds = customer.reviews.map((r) => r.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true, slug: true },
  });
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]));

  return (
    <div>
      <Link
        href="/admin/customers"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> Back to logbook
      </Link>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">{customer.name}</h1>
          <p className="mt-1 text-sm text-muted">
            Member since {fmtDate(customer.createdAt)}
          </p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-2xl border border-line bg-white px-5 py-3 text-center">
            <p className="font-display text-2xl text-gold">{orders.length}</p>
            <p className="text-[0.65rem] text-muted uppercase tracking-wide">Orders</p>
          </div>
          <div className="rounded-2xl border border-line bg-white px-5 py-3 text-center">
            <p className="font-display text-2xl text-gold">{naira(totalSpend)}</p>
            <p className="text-[0.65rem] text-muted uppercase tracking-wide">Total spent</p>
          </div>
          <div className="rounded-2xl border border-line bg-white px-5 py-3 text-center">
            <p className="font-display text-2xl">{customer.reviews.length}</p>
            <p className="text-[0.65rem] text-muted uppercase tracking-wide">Reviews</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Contact card */}
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-lg mb-4">Contact details</h2>
          <dl className="flex flex-col gap-3 text-sm">
            <div className="flex gap-3">
              <Mail className="h-4 w-4 text-muted mt-0.5 flex-none" strokeWidth={1.5} />
              <div>
                <dt className="text-[0.65rem] uppercase tracking-wider text-muted">Email</dt>
                <dd className="mt-0.5">{customer.email}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="h-4 w-4 text-muted mt-0.5 flex-none" strokeWidth={1.5} />
              <div>
                <dt className="text-[0.65rem] uppercase tracking-wider text-muted">Phone</dt>
                <dd className="mt-0.5">{customer.phone || "—"}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="h-4 w-4 text-muted mt-0.5 flex-none" strokeWidth={1.5} />
              <div>
                <dt className="text-[0.65rem] uppercase tracking-wider text-muted">Address</dt>
                <dd className="mt-0.5 leading-snug">
                  {customer.address ? (
                    <>
                      {customer.address}
                      {customer.city && <>, {customer.city}</>}
                      {customer.state && <>, {customer.state}</>}
                    </>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Bell className="h-4 w-4 text-muted mt-0.5 flex-none" strokeWidth={1.5} />
              <div>
                <dt className="text-[0.65rem] uppercase tracking-wider text-muted">
                  Notifications
                </dt>
                <dd className="mt-0.5">
                  {customer.notifyNew ? (
                    <span className="text-emerald-700">Subscribed</span>
                  ) : (
                    <span className="text-muted">Unsubscribed</span>
                  )}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Order history — spans 2 cols */}
        <div className="lg:col-span-2 rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-lg mb-4">
            Order history{" "}
            <span className="font-sans text-sm font-normal text-muted">
              ({orders.length} orders)
            </span>
          </h2>
          {orders.length === 0 ? (
            <p className="text-sm text-muted">No orders matched to this email.</p>
          ) : (
            <div className="flex flex-col divide-y divide-line">
              {orders.map((o) => (
                <div key={o.id} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/admin/orders/${o.id}`}
                        className="font-medium text-sm hover:text-gold transition-colors"
                      >
                        {o.ref}
                      </Link>
                      <p className="text-xs text-muted mt-0.5">
                        {fmtDateTime(o.createdAt)}
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        {o.items.map((i) => `${i.name}${i.size ? ` (${i.size})` : ""} ×${i.quantity}`).join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 flex-none">
                      <StatusBadge status={o.status} />
                      <span className="font-semibold text-sm tabular-nums">
                        {naira(o.total)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      {customer.reviews.length > 0 && (
        <div className="mt-6 rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-lg mb-4 flex items-center gap-2">
            <Star className="h-4 w-4 text-gold" strokeWidth={1.5} />
            Reviews written
          </h2>
          <div className="flex flex-col divide-y divide-line">
            {customer.reviews.map((r) => {
              const product = productMap[r.productId];
              return (
                <div key={r.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    {product && (
                      <a
                        href={`/shop/${product.slug}`}
                        target="_blank"
                        className="text-sm font-medium hover:text-gold transition-colors"
                      >
                        {product.name} ↗
                      </a>
                    )}
                    <p className="text-xs text-muted mt-0.5">{fmtDate(r.createdAt)}</p>
                    <p className="text-sm text-ink/75 mt-2 leading-relaxed">{r.body}</p>
                  </div>
                  <div className="flex-none flex flex-col items-end gap-1">
                    <StarDisplay rating={r.rating} />
                    <span
                      className={`text-[0.6rem] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        r.approved
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {r.approved ? "Published" : "Pending"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
