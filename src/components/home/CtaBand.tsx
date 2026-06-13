import { Artwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CTAHeadline } from "./CTAHeadline";
import { waLink } from "@/lib/whatsapp";
import { getSettings } from "@/lib/settings";

export async function CtaBand() {
  const s = await getSettings();
  const waUrl = waLink(
    `Hello PowerFashionEmpire! I'd like some help choosing a piece.`,
    s.whatsapp,
  );

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Artwork
          variant="wine"
          seed="cta-band"
          showLabel={false}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-ink/55" />
      </div>

      <div className="wrap relative z-10 py-24 text-center text-ivory lg:py-32">
        {/* Each word staggers in — gives the headline editorial weight */}
        <CTAHeadline text="Ready to wear your power?" />

        <Reveal delay={0.55}>
          <p className="mx-auto mt-5 max-w-xl text-ivory/75">
            Shop the collection, or message us on WhatsApp and we&rsquo;ll help
            you find — or create — the perfect piece.
          </p>
        </Reveal>

        <Reveal delay={0.75}>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button href="/shop" variant="light" arrow>
              Shop the collection
            </Button>
            <Button href={waUrl} variant="outlineLight">
              Chat on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
