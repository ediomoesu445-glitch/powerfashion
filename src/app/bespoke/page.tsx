import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Artwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MediaGallery } from "@/components/ui/MediaGallery";
import { BookingForm } from "@/components/forms/BookingForm";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Bespoke Atelier",
  description:
    "Made-to-measure agbada, gowns, senator sets, aso-ebi and bridal — crafted by PowerFashionEmpire's atelier in Nsit Ibom. Book a fitting.",
};

export const dynamic = "force-dynamic";

const steps = [
  { n: "01", t: "Consultation", d: "Share your occasion, inspiration and timeline with our stylist." },
  { n: "02", t: "Measurement", d: "Precise measurements in-atelier or via guided video call." },
  { n: "03", t: "The Craft", d: "Cut, sewn and hand-finished by our master tailors." },
  { n: "04", t: "Final Fitting", d: "Perfected to the millimetre before it reaches you." },
];

const crafts = [
  { t: "Agbada & Kaftans", d: "Ceremonial grandeur in brocade, lace and aso-oke." },
  { t: "Evening Gowns", d: "Sculpted, draped and beaded for the spotlight." },
  { t: "Senator Sets", d: "Sharp, modern suiting with a West-African soul." },
  { t: "Aso-Ebi", d: "Coordinated family and group looks, made to photograph." },
  { t: "Bridal", d: "From traditional engagement to the white wedding." },
  { t: "Reworks", d: "Alterations and restyling of treasured pieces." },
];

export default async function BespokePage() {
  const atelierMedia = await prisma.media.findMany({
    where: { category: "bespoke" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <PageHeader
        eyebrow="Made to Measure"
        title="The Bespoke Atelier"
        description="One fitting, and every future piece is cut to your exact measurements. This is clothing made for you — and only you."
        tone="dark"
      />

      {/* Intro */}
      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-[var(--shadow-soft)]">
            <Artwork variant="editorial" seed="bespoke-intro" label="Atelier" className="h-full w-full" />
          </div>
        </Reveal>
        <div>
          <SectionLabel
            eyebrow="Craftsmanship"
            title="A wardrobe that fits like it was painted on"
            description="Our Nsit Ibom atelier blends old-world tailoring with a modern, editorial eye. Every commission is a collaboration — your story, our hands."
          />
          <Reveal delay={0.1}>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <p className="font-display text-4xl text-gold">7–14</p>
                <p className="text-sm text-muted">Days, typical turnaround</p>
              </div>
              <div>
                <p className="font-display text-4xl text-gold">500+</p>
                <p className="text-sm text-muted">Bespoke commissions</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="wrap">
          <SectionLabel eyebrow="The Process" title="From idea to icon, in four steps" align="center" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="border-t border-ink/15 pt-5">
                  <span className="font-display text-5xl text-gold">{s.n}</span>
                  <h3 className="mt-3 text-xl">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we craft */}
      <section className="wrap py-20 lg:py-28">
        <SectionLabel eyebrow="Commissions" title="What we craft" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {crafts.map((c, i) => (
            <Reveal key={c.t} delay={(i % 3) * 0.06}>
              <div className="h-full bg-ivory p-8 transition-colors hover:bg-ivory-deep">
                <h3 className="font-display text-2xl">{c.t}</h3>
                <p className="mt-2 text-sm text-muted">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Atelier gallery (uploaded from the admin Media library) */}
      {atelierMedia.length > 0 && (
        <section className="bg-cream py-20 lg:py-28">
          <div className="wrap">
            <SectionLabel
              eyebrow="Inside the Atelier"
              title="Where the craft happens"
              description="Behind-the-scenes photos and films from our Nsit Ibom studio."
              align="center"
            />
            <div className="mt-12">
              <MediaGallery items={atelierMedia} />
            </div>
          </div>
        </section>
      )}

      {/* Booking */}
      <section className="bg-ink py-20 text-ivory lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel
              eyebrow="Book a Fitting"
              title="Let's make something unforgettable"
              description="Tell us about your occasion and we'll be in touch on WhatsApp to confirm your appointment. Consultations are complimentary."
              tone="light"
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3 text-sm text-ivory/75">
                <li>· Complimentary first consultation</li>
                <li>· In-atelier or remote measurement</li>
                <li>· Nationwide delivery on finished pieces</li>
                <li>· Pay by transfer, Paystack or on delivery</li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <BookingForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
