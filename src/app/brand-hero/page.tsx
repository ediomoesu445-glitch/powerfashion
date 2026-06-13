import type { Metadata } from "next";
import BrandShaderHero from "@/components/ui/brand-shader-hero";

export const metadata: Metadata = {
  title: "Brand Hero Preview",
};

export default function BrandHeroPage() {
  return (
    <BrandShaderHero
      eyebrow="Luxury Fashion House · Uyo, Akwa Ibom"
      headline={{ line1: "Wear Your", line2: "Power." }}
      subtitle="Ready-to-wear, bespoke tailoring and rare fabrics — hand-finished in Uyo and delivered nationwide. Dressing for those who arrive with intention."
      primary={{ text: "Explore the Shop", href: "/shop" }}
      secondary={{ text: "Book a Fitting", href: "/bespoke" }}
    />
  );
}
