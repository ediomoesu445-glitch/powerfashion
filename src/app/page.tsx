import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { SignatureLooks } from "@/components/home/SignatureLooks";
import { BespokeTeaser } from "@/components/home/BespokeTeaser";
import { LookbookTeaser } from "@/components/home/LookbookTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export const revalidate = 60;

const marqueeItems = [
  "Bespoke Tailoring",
  "Premium Fabrics",
  "Hand-Finished",
  "Nationwide Delivery",
  "Aso-Ebi Atelier",
  "Made in Uyo",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="bg-ink py-5">
        <Marquee items={marqueeItems} />
      </div>
      <CategoryShowcase />
      <FeaturedProducts />
      <Testimonials />
      <SignatureLooks />
      <BespokeTeaser />
      <LookbookTeaser />
      <CtaBand />
    </>
  );
}
