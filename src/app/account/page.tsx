import { redirect } from "next/navigation";
import { Bell, BellOff, LogOut, MapPin, Star } from "lucide-react";
import { getCustomerSession } from "@/lib/customer-auth";
import { prisma } from "@/lib/db";
import { logoutCustomer, updateNotifyPrefs, updateProfile } from "@/actions/customer";
import { StarDisplay } from "@/components/reviews/StarPicker";
import { fmtDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getCustomerSession();
  if (!session) redirect("/account/login");

  const customer = await prisma.customer.findUnique({
    where: { id: session.id },
    include: {
      reviews: {
        orderBy: { createdAt: "desc" },
        include: { customer: { select: { name: true } } },
      },
    },
  });
  if (!customer) redirect("/account/login");

  const reviews = await prisma.review.findMany({
    where: { customerId: session.id },
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { name: true } } },
  });

  const productIds = reviews.map((r) => r.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true, slug: true },
  });
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]));

  return (
    <div className="flex flex-col gap-8">
      {/* Welcome */}
      <div>
        <p className="eyebrow text-gold-bright mb-2">Your account</p>
        <h1 className="font-display text-4xl sm:text-5xl">{customer.name}</h1>
        <p className="mt-1 text-sm text-muted">{customer.email}</p>
      </div>

      {/* Profile card */}
      <div className="rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center gap-3 mb-4">
          <MapPin className="h-5 w-5 text-gold" strokeWidth={1.5} />
          <h2 className="font-display text-xl">Your details</h2>
        </div>
        <form action={updateProfile} className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Full name
            </label>
            <input
              type="text"
              name="name"
              defaultValue={customer.name}
              className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-sm outline-none transition-colors focus:border-ink"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              defaultValue={customer.phone ?? ""}
              placeholder="+234 800 000 0000"
              className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-sm outline-none transition-colors focus:border-ink"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
              City
            </label>
            <input
              type="text"
              name="city"
              defaultValue={customer.city ?? ""}
              placeholder="Uyo"
              className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-sm outline-none transition-colors focus:border-ink"
            />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Address
            </label>
            <input
              type="text"
              name="address"
              defaultValue={customer.address ?? ""}
              placeholder="Street address"
              className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-sm outline-none transition-colors focus:border-ink"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
              State
            </label>
            <input
              type="text"
              name="state"
              defaultValue={customer.state ?? ""}
              placeholder="Akwa Ibom"
              className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-sm outline-none transition-colors focus:border-ink"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-full bg-ink px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-gold"
            >
              Save details
            </button>
          </div>
        </form>
      </div>

      {/* Notifications card */}
      <div className="rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center gap-3 mb-4">
          {customer.notifyNew ? (
            <Bell className="h-5 w-5 text-gold" strokeWidth={1.5} />
          ) : (
            <BellOff className="h-5 w-5 text-muted" strokeWidth={1.5} />
          )}
          <h2 className="font-display text-xl">Notifications</h2>
        </div>
        <form action={updateNotifyPrefs} className="flex flex-col gap-4">
          <label className="flex cursor-pointer items-start gap-3">
            <div className="relative mt-0.5 flex-none">
              <input
                type="checkbox"
                name="notifyNew"
                defaultChecked={customer.notifyNew}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-line bg-white checked:border-gold checked:bg-gold transition-colors"
              />
              <svg
                className="pointer-events-none absolute inset-0 m-auto h-3 w-3 text-white opacity-0 peer-checked:opacity-100"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 6l3 3 5-5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium">New arrivals &amp; collections</p>
              <p className="text-xs text-muted mt-0.5">
                Get an email when a new product or collection is published.
              </p>
            </div>
          </label>

          <button
            type="submit"
            className="self-start rounded-full bg-ink px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-gold"
          >
            Save preferences
          </button>
        </form>
      </div>

      {/* Reviews */}
      <div className="rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center gap-3 mb-4">
          <Star className="h-5 w-5 text-gold" strokeWidth={1.5} />
          <h2 className="font-display text-xl">Your reviews</h2>
        </div>
        {reviews.length === 0 ? (
          <p className="text-sm text-muted">
            You haven&apos;t written any reviews yet.
          </p>
        ) : (
          <div className="flex flex-col divide-y divide-line">
            {reviews.map((r) => {
              const product = productMap[r.productId];
              return (
                <div key={r.id} className="py-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      {product ? (
                        <a
                          href={`/shop/${product.slug}`}
                          className="text-sm font-medium hover:text-gold transition-colors"
                        >
                          {product.name}
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-muted">
                          Product removed
                        </span>
                      )}
                      <p className="text-xs text-muted mt-0.5">
                        {fmtDate(r.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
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
                  <p className="text-sm text-ink/75 leading-relaxed">{r.body}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Sign out */}
      <form action={logoutCustomer}>
        <button
          type="submit"
          className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.5} />
          Sign out
        </button>
      </form>
    </div>
  );
}
