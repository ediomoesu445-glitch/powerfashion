import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ReviewList } from "@/components/reviews/ReviewList";
import { getProductBySlug, getRelated } from "@/lib/catalog";
import { getCustomerSession } from "@/lib/customer-auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Not Found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, session] = await Promise.all([
    getProductBySlug(slug),
    getCustomerSession(),
  ]);
  if (!product) notFound();

  const [related, approvedReviews, myReview] = await Promise.all([
    getRelated(product),
    prisma.review.findMany({
      where: { productId: product.id, approved: true },
      orderBy: { createdAt: "desc" },
      include: { customer: { select: { name: true } } },
    }),
    session
      ? prisma.review.findUnique({
          where: {
            customerId_productId: {
              customerId: session.id,
              productId: product.id,
            },
          },
        })
      : null,
  ]);

  const average =
    approvedReviews.length > 0
      ? approvedReviews.reduce((s, r) => s + r.rating, 0) /
        approvedReviews.length
      : 0;

  return (
    <>
      <ProductDetail product={product} />

      {/* Reviews section */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="wrap max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl mb-10">
            {approvedReviews.length > 0
              ? `Reviews (${approvedReviews.length})`
              : "Reviews"}
          </h2>

          <ReviewList
            reviews={approvedReviews}
            average={average}
            total={approvedReviews.length}
          />

          <div className={approvedReviews.length > 0 ? "mt-10 pt-10 border-t border-line" : ""}>
            <h3 className="font-display text-2xl mb-6">
              {approvedReviews.length === 0 ? "Be the first to review" : "Write a review"}
            </h3>
            <ReviewForm
              productId={product.id}
              productSlug={slug}
              isLoggedIn={!!session}
              alreadyReviewed={!!myReview}
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ivory-deep py-20">
          <div className="wrap">
            <h2 className="font-display text-3xl sm:text-4xl">
              You may also like
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 0.06}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
