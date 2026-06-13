import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { getFeatured } from "@/lib/catalog";

export async function FeaturedProducts() {
  const products = await getFeatured();

  return (
    <section className="bg-ivory-deep py-20 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionLabel
            eyebrow="The Edit"
            title="Pieces we're loving now"
          />
          <Reveal>
            <Button href="/shop" variant="outline" arrow>
              View all
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 0.07}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
