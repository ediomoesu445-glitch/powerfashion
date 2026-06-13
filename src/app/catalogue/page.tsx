import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogueClient } from "@/components/catalogue/CatalogueClient";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Browse PowerFashionEmpire's visual archive — past and present looks, ready-to-wear, bespoke creations, fabrics and accessories. Select what you love and order directly via WhatsApp.",
};

export const dynamic = "force-dynamic";

export default async function CataloguePage() {
  const [media, settings] = await Promise.all([
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
    getSettings(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Visual Archive"
        title="The Catalogue"
        description="Every look, every season — past and present. Browse the full PowerFashionEmpire archive, select the pieces you love, and order directly through WhatsApp."
        tone="dark"
      />
      <CatalogueClient items={media} whatsapp={settings.whatsapp} />
    </>
  );
}
