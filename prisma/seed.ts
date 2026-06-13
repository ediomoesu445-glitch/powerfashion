import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { PRODUCTS, COLLECTIONS } from "../src/lib/products";
import { site } from "../src/lib/site";

const prisma = new PrismaClient();

async function main() {
  // --- Products ---
  for (const p of PRODUCTS) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        name: p.name,
        price: p.price,
        category: p.category,
        categoryLabel: p.categoryLabel,
        tag: p.tag ?? null,
        description: p.description,
        details: JSON.stringify(p.details ?? []),
        sizes: JSON.stringify(p.sizes ?? []),
        image: p.image ?? null,
        stock: 12,
        featured: p.featured ?? false,
      },
    });
  }

  // --- Collections ---
  for (let i = 0; i < COLLECTIONS.length; i++) {
    const c = COLLECTIONS[i];
    await prisma.collection.upsert({
      where: { slug: c.id },
      update: {},
      create: {
        slug: c.id,
        name: c.name,
        season: c.season,
        blurb: c.blurb,
        variant: c.variant,
        sortOrder: i,
      },
    });
  }

  // --- Settings ---
  const defaults: Record<string, string> = {
    tagline: site.tagline,
    whatsapp: site.whatsapp,
    phoneDisplay: site.phoneDisplay,
    email: site.email,
    hours: site.hours,
    "address.line1": site.address.line1,
    "address.line2": site.address.line2,
    "address.city": site.address.city,
    "address.state": site.address.state,
    "socials.instagram": site.socials.instagram,
    "socials.tiktok": site.socials.tiktok,
    "socials.facebook": site.socials.facebook,
  };
  for (const [key, value] of Object.entries(defaults)) {
    await prisma.setting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }

  // --- First admin user ---
  const email = process.env.SEED_ADMIN_EMAIL || "admin@powerfashion.ng";
  const password = process.env.SEED_ADMIN_PASSWORD || "powerfashion123";
  const name = process.env.SEED_ADMIN_NAME || "PowerFashionEmpire Admin";
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: { email, name, passwordHash, role: "admin" },
  });

  console.log(
    `Seeded ${PRODUCTS.length} products, ${COLLECTIONS.length} collections, settings, and admin (${email}).`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
