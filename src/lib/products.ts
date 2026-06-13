import type { Category, Product } from "./types";

export interface CategoryMeta {
  id: Category;
  label: string;
  blurb: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "ready-to-wear",
    label: "Ready-to-Wear",
    blurb: "Finished statement pieces — agbada, gowns, senator sets & more.",
  },
  {
    id: "fabrics",
    label: "Fabrics",
    blurb: "Rare lace, ankara, handwoven aso-oke and adire, sold by the yard.",
  },
  {
    id: "accessories",
    label: "Accessories",
    blurb: "Beadwork, clutches, footwear and the finishing touches.",
  },
];

const SIZES = ["S", "M", "L", "XL", "Tailored"];

export const PRODUCTS: Product[] = [
  // ---------------- Ready-to-Wear ----------------
  {
    id: "rtw-01",
    slug: "royal-agbada-set",
    name: "Royal Agbada, Three-Piece",
    price: 185000,
    category: "ready-to-wear",
    categoryLabel: "Ready-to-Wear",
    tag: "Signature",
    description:
      "A flowing hand-finished agbada in premium guinea brocade, with intricate gold thread embroidery at the neckline. Includes the agbada, inner kaftan and matching trousers.",
    details: [
      "Premium guinea brocade",
      "Hand-embroidered neckline",
      "Agbada + kaftan + trousers",
      "Dry clean only",
    ],
    sizes: SIZES,
    featured: true,
  },
  {
    id: "rtw-02",
    slug: "aurora-evening-gown",
    name: "Aurora Evening Gown",
    price: 150000,
    category: "ready-to-wear",
    categoryLabel: "Ready-to-Wear",
    tag: "New",
    description:
      "A sculpted floor-length gown in stretch crepe with a draped bodice and a subtle thigh-high slit — engineered to move with you through any evening.",
    details: [
      "Italian stretch crepe",
      "Boned, draped bodice",
      "Concealed back zip",
      "Fully lined",
    ],
    sizes: SIZES,
    featured: true,
  },
  {
    id: "rtw-03",
    slug: "imperial-senator-set",
    name: "Imperial Senator Set",
    price: 95000,
    category: "ready-to-wear",
    categoryLabel: "Ready-to-Wear",
    description:
      "A tailored two-piece senator in soft cashmere-blend wool with a clean mandarin collar and tonal stitching. Quietly powerful, endlessly versatile.",
    details: [
      "Cashmere-blend wool",
      "Mandarin collar",
      "Tonal hand-stitching",
      "Two-piece set",
    ],
    sizes: SIZES,
    featured: true,
  },
  {
    id: "rtw-04",
    slug: "ima-ankara-midi-dress",
    name: "Ima Ankara Midi Dress",
    price: 62000,
    category: "ready-to-wear",
    categoryLabel: "Ready-to-Wear",
    description:
      "A flattering midi cut in vibrant wax-print cotton with a cinched waist and pockets. Day-to-night ease with unmistakable presence.",
    details: ["100% wax-print cotton", "Cinched waist", "Side pockets", "Midi length"],
    sizes: SIZES,
  },
  {
    id: "rtw-05",
    slug: "heritage-embroidered-kaftan",
    name: "Heritage Embroidered Kaftan",
    price: 88000,
    category: "ready-to-wear",
    categoryLabel: "Ready-to-Wear",
    tag: "Bestseller",
    description:
      "A relaxed-fit kaftan in airy linen-cotton, finished with placed embroidery along the placket. Effortless luxury for warm Uyo evenings.",
    details: ["Linen-cotton blend", "Placed embroidery", "Relaxed fit", "Breathable weave"],
    sizes: SIZES,
    featured: true,
  },
  {
    id: "rtw-06",
    slug: "ekong-tailored-two-piece",
    name: "Ekòng Tailored Two-Piece",
    price: 78000,
    category: "ready-to-wear",
    categoryLabel: "Ready-to-Wear",
    description:
      "A sharp co-ord set — structured blazer and wide-leg trousers in textured suiting. Modern power dressing with a West-African soul.",
    details: ["Textured suiting", "Structured blazer", "Wide-leg trousers", "Half-lined"],
    sizes: SIZES,
  },

  // ---------------- Fabrics ----------------
  {
    id: "fab-01",
    slug: "swiss-voile-lace",
    name: "Premium Swiss Voile Lace · 5 Yards",
    price: 120000,
    category: "fabrics",
    categoryLabel: "Fabrics",
    tag: "Limited",
    description:
      "Exquisite Swiss voile lace with raised cord embroidery and a soft hand-feel. Sold as a 5-yard piece — enough for a complete outfit.",
    details: ["Genuine Swiss voile", "Cord embroidery", "5-yard piece", "Stone-ready"],
    featured: true,
  },
  {
    id: "fab-02",
    slug: "signature-ankara-wax",
    name: "Signature Ankara Wax · 6 Yards",
    price: 35000,
    category: "fabrics",
    categoryLabel: "Fabrics",
    description:
      "Full-bodied wax print in saturated colour, with crisp lines that hold their vibrance wash after wash. A 6-yard length.",
    details: ["Guaranteed wax print", "6-yard length", "Colour-fast", "44\" wide"],
  },
  {
    id: "fab-03",
    slug: "handwoven-aso-oke-set",
    name: "Handwoven Aso-Oke Set",
    price: 140000,
    category: "fabrics",
    categoryLabel: "Fabrics",
    tag: "Artisan",
    description:
      "Traditionally handwoven aso-oke with metallic accents, presented as a coordinated set for gele, iro and agbada. Each piece is loom-unique.",
    details: ["Hand-loomed", "Metallic accent thread", "Coordinated 3-piece set", "One-of-a-kind"],
    featured: true,
  },
  {
    id: "fab-04",
    slug: "indigo-adire-silk",
    name: "Indigo Adire Silk · 4 Yards",
    price: 55000,
    category: "fabrics",
    categoryLabel: "Fabrics",
    description:
      "Hand-dyed adire on a lustrous silk-blend base, each length carrying the gentle irregularities of true resist-dye craft.",
    details: ["Natural indigo dye", "Silk-blend base", "4-yard length", "Hand-finished"],
  },

  // ---------------- Accessories ----------------
  {
    id: "acc-01",
    slug: "mbre-beaded-clutch",
    name: "Mbre Beaded Clutch",
    price: 42000,
    category: "accessories",
    categoryLabel: "Accessories",
    tag: "New",
    description:
      "A hand-beaded evening clutch with a structured frame and detachable chain. The perfect punctuation to a tailored look.",
    details: ["Hand-beaded", "Structured frame", "Detachable chain", "Satin lining"],
    featured: true,
  },
  {
    id: "acc-02",
    slug: "regal-coral-bead-set",
    name: "Regal Coral Bead Set",
    price: 68000,
    category: "accessories",
    categoryLabel: "Accessories",
    tag: "Bestseller",
    description:
      "A statement coral necklace, bracelet and earring set — ceremonial elegance for weddings and milestone celebrations.",
    details: ["Coral & brass", "Necklace + bracelet + earrings", "Adjustable clasp", "Gift-boxed"],
  },
  {
    id: "acc-03",
    slug: "atelier-leather-slip-ons",
    name: "Atelier Leather Slip-Ons",
    price: 52000,
    category: "accessories",
    categoryLabel: "Accessories",
    description:
      "Hand-lasted full-grain leather slip-ons with a cushioned footbed. Refined enough for ceremony, comfortable enough for the day.",
    details: ["Full-grain leather", "Cushioned footbed", "Hand-lasted", "Sizes 39–46"],
  },
  {
    id: "acc-04",
    slug: "statement-gele",
    name: "Statement Auto-Gele",
    price: 30000,
    category: "accessories",
    categoryLabel: "Accessories",
    description:
      "A pre-tied auto-gele in structured aso-oke — flawless headwrap drama in seconds, no tying required.",
    details: ["Pre-tied auto-gele", "Structured aso-oke", "Adjustable fit", "Travel-ready"],
  },
];

export const COLLECTIONS = [
  {
    id: "harmattan-royale",
    name: "Harmattan Royale",
    season: "Festive '25",
    blurb: "Regal silhouettes in gold, wine and deep ink for the celebration season.",
    variant: "wine" as const,
  },
  {
    id: "ibom-modern",
    name: "Ibom Modern",
    season: "Resort '25",
    blurb: "Lightweight tailoring and easy linens built for the coastal South-South.",
    variant: "editorial" as const,
  },
  {
    id: "aso-ebi-atelier",
    name: "Aso-Ebi Atelier",
    season: "Bridal",
    blurb: "Coordinated family looks, fabric-led and made to photograph beautifully.",
    variant: "fabrics" as const,
  },
  {
    id: "noir-power",
    name: "Noir Power",
    season: "Evening",
    blurb: "After-dark dressing — sculpted gowns and razor-sharp senator suiting.",
    variant: "accessories" as const,
  },
  {
    id: "heritage-weave",
    name: "Heritage Weave",
    season: "Artisan",
    blurb: "A study in handwoven aso-oke and natural adire, made with master weavers.",
    variant: "ready-to-wear" as const,
  },
  {
    id: "first-light",
    name: "First Light",
    season: "Spring '26",
    blurb: "Soft palettes and fluid cuts — the quietly confident everyday edit.",
    variant: "hero" as const,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "My wedding agbada was beyond anything I imagined. The fit, the embroidery, the finishing — PowerFashionEmpire turned heads all night.",
    name: "Emem Bassey",
    role: "Groom · Uyo",
  },
  {
    quote:
      "I ordered a senator set on WhatsApp and it arrived in Lagos in three days, perfectly tailored. This is how luxury should feel.",
    name: "Tunde Adeyemi",
    role: "Client · Lagos",
  },
  {
    quote:
      "The bespoke team measured me once and now every piece fits like it was painted on. I don't shop anywhere else.",
    name: "Idara Okon",
    role: "Bridal client · Calabar",
  },
];

// ---------------- Helpers ----------------
export const allProducts = () => PRODUCTS;

export const getProductBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

export const getFeatured = () => PRODUCTS.filter((p) => p.featured).slice(0, 6);

export const getByCategory = (category: Category) =>
  PRODUCTS.filter((p) => p.category === category);

export const getRelated = (product: Product, n = 4) =>
  PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, n);
