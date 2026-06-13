import { Artwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BespokeStep } from "./BespokeStep";

const steps = [
  { n: "01", t: "Consultation", d: "Share your occasion, your inspiration and your timeline." },
  { n: "02", t: "Measurement", d: "Precise measurements taken in-atelier or via guided video." },
  { n: "03", t: "The Craft", d: "Cut, sewn and hand-finished by our master tailors." },
  { n: "04", t: "Final Fitting", d: "Perfected to the millimetre before it reaches you." },
];

export function BespokeTeaser() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-[var(--shadow-soft)] sm:aspect-[4/5]">
            <Artwork
              variant="editorial"
              seed="bespoke-atelier"
              label="Bespoke"
              className="h-full w-full"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold-bright" />
              <span className="eyebrow text-gold-bright">Bespoke Atelier</span>
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Tailored to you,{" "}
              <span className="italic text-gold">down to the last stitch</span>
            </h2>
            <p className="mt-4 max-w-lg text-muted">
              Our atelier crafts made-to-measure agbada, gowns, senator sets and
              aso-ebi for the occasions that matter. One fitting, and every future
              piece is cut to your exact measurements.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {steps.map((s, i) => (
              <BespokeStep key={s.n} {...s} delay={i * 0.08} />
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-9">
              <Button href="/bespoke" variant="primary" arrow>
                Start your bespoke piece
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
