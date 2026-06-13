import type { Metadata, Viewport } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { SettingsProvider } from "@/context/SettingsContext";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { getSettings } from "@/lib/settings";
import { getCustomerSession } from "@/lib/customer-auth";
import { site } from "@/lib/site";

const display = Cormorant({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.name,
  description: site.description,
  url: "https://powerfashion.ng",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: "NG",
  },
  openingHours: "Mo-Sa 09:00-19:00",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://powerfashion.ng"),
  title: {
    default: `${site.name} — Luxury Fashion House, ${site.address.city}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "PowerFashionEmpire",
    "Nsit Ibom fashion",
    "Akwa Ibom designer",
    "bespoke tailoring Nigeria",
    "ready to wear",
    "agbada",
    "ankara",
    "aso-oke",
  ],
  alternates: {
    canonical: "https://powerfashion.ng",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "en_NG",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/og"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ece3d2" },
    { media: "(prefers-color-scheme: dark)", color: "#15110f" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, customer] = await Promise.all([
    getSettings(),
    getCustomerSession(),
  ]);

  return (
    <html
      lang="en-NG"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SettingsProvider value={settings}>
          <CartProvider>
            <SiteFrame customerName={customer?.name}>{children}</SiteFrame>
          </CartProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
