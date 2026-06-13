import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Artwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TiltCard } from "@/components/ui/TiltCard";
import { CATEGORIES } from "@/lib/products";

export function CategoryShowcase() {
  return (
    <section className="wrap py-16 lg:py-28">
      <SectionLabel
        eyebrow="Explore"
        title="Four ways to wear PowerFashionEmpire"
        description="From statement ready-to-wear to fabrics by the yard and the finishing touches — every piece is chosen and finished by hand."
      />

      {/* Mobile: horizontal scroll · Desktop: grid */}
      <div
        className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:mt-12 md:grid md:gap-5 md:grid-cols-2 md:px-0 lg:grid-cols-4"
        style={{ scrollbarWidth: "none" }}
      >
        {CATEGORIES.map((cat, i) => (
          <div key={cat.id} className="w-[72vw] flex-none snap-start md:w-auto">
            <Reveal delay={i * 0.08}>
              <TiltCard depth={3}>
                <Link
                  href={`/shop?category=${cat.id}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-cream md:aspect-[4/5]"
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                    <Artwork
                      variant={cat.id}
                      seed={cat.id}
                      showLabel={false}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-ivory md:p-6">
                    <h3 className="font-display text-2xl md:text-3xl">{cat.label}</h3>
                    <p className="mt-1.5 hidden max-w-xs text-sm text-ivory/75 md:block">
                      {cat.blurb}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                      Discover
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          </div>
        ))}

        {/* Bespoke promo tile */}
        <div className="w-[72vw] flex-none snap-start md:w-auto">
          <Reveal delay={CATEGORIES.length * 0.08}>
            <TiltCard depth={3}>
              <Link
                href="/bespoke"
                className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-xl bg-ink p-4 text-ivory md:aspect-[4/5] md:p-6"
              >
                <span className="eyebrow text-gold-soft">Made to measure</span>
                <div>
                  <h3 className="font-display text-3xl leading-tight md:text-4xl">
                    The Bespoke Atelier
                  </h3>
                  <p className="mt-2 hidden text-sm text-ivory/70 md:block">
                    One measurement. A wardrobe that fits like it was painted on.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                    Book a fitting
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
