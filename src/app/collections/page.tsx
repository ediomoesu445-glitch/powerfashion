import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Artwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PFWatermark } from "@/components/ui/LogoMark";
import { getCollections } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore PowerFashionEmpire's seasonal collections — from festive grandeur to everyday luxury.",
};

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const collections = await getCollections();
  return (
    <>
      <PageHeader
        eyebrow="Lookbook"
        title="Collections"
        description="Seasonal stories told in fabric and silhouette. Each collection is a mood — explore, then shop the pieces."
        tone="dark"
      />

      <section className="wrap py-16 lg:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {collections.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 0.08}>
              <Link
                href="/shop"
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-cream"
              >
                {/* Cover photo (if uploaded) or generated artwork */}
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                  {c.cover ? (
                    <Image
                      src={c.cover}
                      alt={c.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <Artwork
                      variant={c.variant}
                      seed={c.id}
                      showLabel={false}
                      className="h-full w-full"
                    />
                  )}
                </div>
                {c.cover && <PFWatermark />}

                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
                  <span className="eyebrow text-gold-soft">{c.season}</span>
                  <h2 className="mt-2 font-display text-4xl">{c.name}</h2>
                  <p className="mt-2 max-w-md text-sm text-ivory/75">{c.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em]">
                    Shop the look
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 text-center">
            <p className="mx-auto max-w-xl font-display text-3xl text-ink sm:text-4xl">
              Want something no one else will be wearing?
            </p>
            <div className="mt-6">
              <Button href="/bespoke" variant="primary" arrow>
                Commission a bespoke piece
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
