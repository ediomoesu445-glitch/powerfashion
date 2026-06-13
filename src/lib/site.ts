/**
 * Central site configuration.
 * Replace placeholder contact details + WhatsApp number with real values before going live.
 */
export const site = {
  name: "PowerFashionEmpire",
  tagline: "Wear Your Power",
  description:
    "PowerFashionEmpire is a luxury fashion house in Nsit Ibom, Akwa Ibom — ready-to-wear, bespoke tailoring, signature collections and premium fabrics, crafted for those who dress with intention.",

  // --- Contact (placeholders — update before launch) ---
  phoneDisplay: "+234 803 000 0000",
  whatsapp: "2348030000000", // digits only, international format, no "+"
  email: "hello@powerfashion.ng",

  address: {
    line1: "Off Etinan-Eket Road",
    line2: "Nsit Ibom",
    city: "Nsit Ibom",
    state: "Akwa Ibom",
    country: "Nigeria",
  },
  hours: "Mon – Sat · 9:00am – 7:00pm",

  socials: {
    instagram: "https://instagram.com/powerfashion",
    tiktok: "https://tiktok.com/@powerfashion",
    facebook: "https://facebook.com/powerfashion",
  },

  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Bespoke", href: "/bespoke" },
    { label: "Collections", href: "/collections" },
    { label: "Catalogue", href: "/catalogue" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
