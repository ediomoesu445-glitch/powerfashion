import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Artwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/Button";
import { getCollections } from "@/lib/catalog";

export async function LookbookTeaser() {
  const collections = (await getCollections()).slice(0, 3);

  return (
    <section className="wrap py-16 lg:py-28">
      <SectionLabel
        eyebrow="Lookbook"
        title="Collections, told as stories"
        description="Seasonal edits that move from the everyday to the ceremonial — each with its own mood, palette and cast of fabrics."
        align="center"
      />

      {/* Mobile: horizontal scroll · Desktop: 3-column grid */}
      <div
        className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:mt-12 md:grid md:gap-5 md:grid-cols-3 md:px-0"
        style={{ scrollbarWidth: "none" }}
      >
        {collections.map((c, i) => (
          <div key={c.id} className="w-[75vw] flex-none snap-start md:w-auto">
            <Reveal delay={i * 0.08}>
              <TiltCard depth={3}>
                <Link
                  href="/collections"
                  className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-cream"
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                    <Artwork
                      variant={c.variant}
                      seed={c.id}
                      showLabel={false}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                  <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-ivory md:p-6">
                    <span className="eyebrow text-gold-soft transition-[letter-spacing] duration-300 group-hover:tracking-[0.38em]">
                      {c.season}
                    </span>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl">{c.name}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                      View collection
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          </div>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 text-center md:mt-12">
          <Button href="/collections" variant="outline" arrow>
            See the full lookbook
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
