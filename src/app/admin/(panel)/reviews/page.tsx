import { approveReview, rejectReview } from "@/actions/reviews";
import { prisma } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { StarDisplay } from "@/components/reviews/StarPicker";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const [pending, approved] = await Promise.all([
    prisma.review.findMany({
      where: { approved: false },
      orderBy: { createdAt: "desc" },
      include: {
        customer: { select: { name: true, email: true } },
      },
    }),
    prisma.review.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 30,
      include: {
        customer: { select: { name: true, email: true } },
      },
    }),
  ]);

  const allProductIds = [...pending, ...approved].map((r) => r.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: allProductIds } },
    select: { id: true, name: true, slug: true },
  });
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]));

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Reviews</h1>
      <p className="mt-1 text-sm text-muted">
        Approve customer reviews before they appear on product pages.
      </p>

      {/* Pending */}
      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl">
            Pending approval
            {pending.length > 0 && (
              <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-sm text-amber-700">
                {pending.length}
              </span>
            )}
          </h2>
        </div>

        {pending.length === 0 ? (
          <div className="rounded-2xl border border-line bg-white p-6 text-center text-sm text-muted">
            No reviews awaiting approval.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {pending.map((r) => {
              const product = productMap[r.productId];
              return (
                <div
                  key={r.id}
                  className="rounded-2xl border border-amber-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-sm">{r.customer.name}</p>
                      <p className="text-xs text-muted">{r.customer.email}</p>
                      {product && (
                        <a
                          href={`/shop/${product.slug}`}
                          target="_blank"
                          className="text-xs text-gold hover:underline mt-0.5 block"
                        >
                          {product.name} ↗
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <StarDisplay rating={r.rating} />
                      <span className="text-xs text-muted">{fmtDate(r.createdAt)}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80 border-l-2 border-line pl-3">
                    {r.body}
                  </p>
                  <div className="mt-4 flex gap-3">
                    <form action={approveReview.bind(null, r.id)}>
                      <button
                        type="submit"
                        className="rounded-full bg-ink px-5 py-2 text-[0.68rem] font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-gold cursor-pointer"
                      >
                        Approve
                      </button>
                    </form>
                    <form action={rejectReview.bind(null, r.id)}>
                      <button
                        type="submit"
                        className="rounded-full border border-line px-5 py-2 text-[0.68rem] font-semibold uppercase tracking-wider text-muted transition-colors hover:border-red-300 hover:text-red-600 cursor-pointer"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Approved */}
      {approved.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl mb-4">Published reviews</h2>
          <div className="rounded-2xl border border-line bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-[0.68rem] uppercase tracking-wider text-muted">
                  <th className="px-5 py-3 text-left">Customer</th>
                  <th className="px-5 py-3 text-left">Product</th>
                  <th className="px-5 py-3 text-left">Rating</th>
                  <th className="px-5 py-3 text-left">Date</th>
                  <th className="px-5 py-3 text-left"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {approved.map((r) => {
                  const product = productMap[r.productId];
                  return (
                    <tr key={r.id} className="hover:bg-cream/40 transition-colors">
                      <td className="px-5 py-3">
                        <p className="font-medium">{r.customer.name}</p>
                        <p className="text-xs text-muted">{r.customer.email}</p>
                      </td>
                      <td className="px-5 py-3">
                        {product ? (
                          <a
                            href={`/shop/${product.slug}`}
                            target="_blank"
                            className="text-gold hover:underline"
                          >
                            {product.name}
                          </a>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3">
                        <StarDisplay rating={r.rating} />
                      </td>
                      <td className="px-5 py-3 text-muted">
                        {fmtDate(r.createdAt)}
                      </td>
                      <td className="px-5 py-3">
                        <form action={rejectReview.bind(null, r.id)}>
                          <button
                            type="submit"
                            className="text-xs text-muted hover:text-red-600 transition-colors cursor-pointer"
                          >
                            Remove
                          </button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Subscribers section */}
      <SubscriberCount />
    </div>
  );
}

async function SubscriberCount() {
  const count = await prisma.customer.count({ where: { notifyNew: true } });
  const total = await prisma.customer.count();
  return (
    <section className="mt-10 rounded-2xl border border-line bg-white p-6">
      <h2 className="font-display text-xl mb-1">Notification subscribers</h2>
      <p className="text-sm text-muted mb-4">
        Customers who will receive email alerts when you publish new products or
        collections.
      </p>
      <div className="flex gap-6">
        <div>
          <p className="font-display text-4xl text-gold">{count}</p>
          <p className="text-xs text-muted mt-1">Subscribed</p>
        </div>
        <div>
          <p className="font-display text-4xl">{total}</p>
          <p className="text-xs text-muted mt-1">Total accounts</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">
        Emails are sent automatically when you create a new active product or
        collection. Configure SMTP credentials in{" "}
        <code className="rounded bg-cream px-1">
          .env (SMTP_HOST, SMTP_USER, SMTP_PASS)
        </code>{" "}
        to enable sending.
      </p>
    </section>
  );
}
