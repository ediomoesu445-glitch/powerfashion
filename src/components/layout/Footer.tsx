"use client";

import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";
import { NewsletterForm } from "./NewsletterForm";
import { LogoMark } from "@/components/ui/LogoMark";

const shopLinks = [
  { label: "Ready-to-Wear", href: "/shop?category=ready-to-wear" },
  { label: "Fabrics", href: "/shop?category=fabrics" },
  { label: "Accessories", href: "/shop?category=accessories" },
  { label: "All Pieces", href: "/shop" },
];

const houseLinks = [
  { label: "Bespoke Atelier", href: "/bespoke" },
  { label: "Collections", href: "/collections" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const s = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory">
      <div className="wrap py-16 lg:py-20">
        {/* Newsletter */}
        <div className="flex flex-col gap-6 border-b border-ivory/10 pb-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h3 className="font-display text-2xl sm:text-3xl">Join the PowerFashionEmpire list</h3>
            <p className="mt-2 text-sm text-ivory/60">
              First access to new collections, private sales and atelier openings.
            </p>
          </div>
          <NewsletterForm />
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <LogoMark size={38} className="text-gold-bright flex-none" />
              <span className="font-display text-3xl leading-none tracking-tight">
                Power<span className="text-gold-bright">Fashion</span>Empire
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
              A luxury fashion house in {s.address.city}, {s.address.state}.
              Ready-to-wear, bespoke tailoring, fabrics and finishing pieces — made
              for those who dress with intention.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={s.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PowerFashionEmpire on Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 transition-colors hover:border-gold-bright hover:text-gold-bright"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.62c-3.15 0-3.5.01-4.74.07-.9.04-1.39.19-1.72.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.33-.28.82-.32 1.72-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.04.9.19 1.39.32 1.72.17.43.37.74.69 1.06.32.32.63.52 1.06.69.33.13.82.28 1.72.32 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.39-.19 1.72-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.33.28-.82.32-1.72.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.19-1.39-.32-1.72a2.85 2.85 0 0 0-.69-1.06 2.85 2.85 0 0 0-1.06-.69c-.33-.13-.82-.28-1.72-.32-1.24-.06-1.59-.07-4.74-.07zm0 2.76a5.46 5.46 0 1 1 0 10.92 5.46 5.46 0 0 1 0-10.92zm0 9a3.54 3.54 0 1 0 0-7.08 3.54 3.54 0 0 0 0 7.08zm6.95-9.22a1.27 1.27 0 1 1-2.55 0 1.27 1.27 0 0 1 2.55 0z" />
                </svg>
              </a>
              <a
                href={s.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PowerFashionEmpire on Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 transition-colors hover:border-gold-bright hover:text-gold-bright"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
                </svg>
              </a>
              <a
                href={s.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PowerFashionEmpire on TikTok"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 transition-colors hover:border-gold-bright hover:text-gold-bright"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.78.12v-3.2a5.78 5.78 0 0 0-.78-.05A5.79 5.79 0 1 0 15.54 15.4V9.01a7.34 7.34 0 0 0 4.3 1.38V7.3a4.29 4.29 0 0 1-3.24-1.48z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="eyebrow text-gold-soft">Shop</h4>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-gold-soft">The House</h4>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              {houseLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-gold-soft">Visit & Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <span>
                  {s.address.line1}, {s.address.line2}
                  <br />
                  {s.address.city}, {s.address.state}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <span>{s.hours}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <a href={`tel:${s.phoneDisplay.replace(/\s/g, "")}`} className="hover:text-ivory">
                  {s.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <a href={`mailto:${s.email}`} className="hover:text-ivory">
                  {s.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row">
          <p className="text-center sm:text-left">© {year} PowerFashionEmpire. All rights reserved.</p>
          <p className="text-center sm:text-right">
            <span className="hidden sm:inline text-gold-soft">Secure payments · </span>Paystack · Flutterwave · Bank Transfer
          </p>
        </div>
      </div>
    </footer>
  );
}
