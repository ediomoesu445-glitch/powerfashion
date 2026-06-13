import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Artwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "PowerFashionEmpire is a luxury fashion house born in Nsit Ibom, Akwa Ibom — where heritage craft meets modern, editorial design.",
};

const values = [
  { t: "Craft first", d: "Every seam, every finish, done by hand and held to a standard you can feel." },
  { t: "Rooted in Nsit Ibom", d: "Proudly Akwa Ibom — championing South-South talent and materials." },
  { t: "Made to last", d: "Considered design and quality fabric, built to outlive trends." },
  { t: "For everyone bold", d: "Men, women, ceremony, every day — dressing with intention." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Heritage, tailored for now"
        description="PowerFashionEmpire was founded on a simple belief: what you wear should make you feel unstoppable."
      />

      {/* Story */}
      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-[var(--shadow-soft)]">
            <Artwork variant="wine" seed="about-story" label="Est. Nsit Ibom" className="h-full w-full" />
          </div>
        </Reveal>
        <div>
          <SectionLabel
            eyebrow="The House"
            title="From Nsit Ibom to a name worn across Nigeria"
            description="What began as a single tailor's table has grown into a full fashion house — ready-to-wear, a bespoke atelier, fabrics and accessories. Through it all, the obsession has stayed the same: impeccable fit, beautiful materials and finishing that quietly says everything."
          />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-lg text-muted">
              We design for the moments that matter — the weddings, the boardrooms,
              the celebrations — and for the everyday confidence in between.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink py-16 text-ivory">
        <div className="wrap grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            { k: "12+", v: "Years of craft" },
            { k: "500+", v: "Bespoke clients" },
            { k: "20+", v: "States delivered to" },
            { k: "100%", v: "Hand-finished" },
          ].map((s, i) => (
            <Reveal key={s.v} delay={i * 0.06}>
              <p className="font-display text-5xl text-gold-bright">{s.k}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ivory/60">
                {s.v}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="wrap py-20 lg:py-28">
        <SectionLabel eyebrow="What we stand for" title="Our values" align="center" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08}>
              <div className="border-t border-line pt-5">
                <h3 className="font-display text-2xl">{v.t}</h3>
                <p className="mt-2 text-sm text-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="wrap text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-4xl sm:text-5xl">
              Come find your next favourite piece
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/shop" variant="primary" arrow>
                Shop the collection
              </Button>
              <Button href="/bespoke" variant="outline">
                Visit the atelier
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
