import { prisma } from "./db";
import { site } from "./site";

export interface SiteSettings {
  name: string;
  tagline: string;
  whatsapp: string;
  phoneDisplay: string;
  email: string;
  hours: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    country: string;
  };
  socials: { instagram: string; tiktok: string; facebook: string };
}

const DEFAULTS: SiteSettings = {
  name: site.name,
  tagline: site.tagline,
  whatsapp: site.whatsapp,
  phoneDisplay: site.phoneDisplay,
  email: site.email,
  hours: site.hours,
  address: { ...site.address },
  socials: { ...site.socials },
};

/** Flat keys persisted in the Setting table. */
export const SETTING_FIELDS = [
  { key: "tagline", label: "Tagline" },
  { key: "whatsapp", label: "WhatsApp number (digits only, e.g. 2348030000000)" },
  { key: "phoneDisplay", label: "Phone (display)" },
  { key: "email", label: "Email" },
  { key: "hours", label: "Opening hours" },
  { key: "address.line1", label: "Address line 1" },
  { key: "address.line2", label: "Address line 2" },
  { key: "address.city", label: "City" },
  { key: "address.state", label: "State" },
  { key: "socials.instagram", label: "Instagram URL" },
  { key: "socials.tiktok", label: "TikTok URL" },
  { key: "socials.facebook", label: "Facebook URL" },
] as const;

export function flattenSettings(s: SiteSettings): Record<string, string> {
  return {
    tagline: s.tagline,
    whatsapp: s.whatsapp,
    phoneDisplay: s.phoneDisplay,
    email: s.email,
    hours: s.hours,
    "address.line1": s.address.line1,
    "address.line2": s.address.line2,
    "address.city": s.address.city,
    "address.state": s.address.state,
    "socials.instagram": s.socials.instagram,
    "socials.tiktok": s.socials.tiktok,
    "socials.facebook": s.socials.facebook,
  };
}

export async function getSettings(): Promise<SiteSettings> {
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((r) => [r.key, r.value]));
  const g = (k: string, d: string) => map.get(k) ?? d;
  return {
    name: DEFAULTS.name,
    tagline: g("tagline", DEFAULTS.tagline),
    whatsapp: g("whatsapp", DEFAULTS.whatsapp),
    phoneDisplay: g("phoneDisplay", DEFAULTS.phoneDisplay),
    email: g("email", DEFAULTS.email),
    hours: g("hours", DEFAULTS.hours),
    address: {
      line1: g("address.line1", DEFAULTS.address.line1),
      line2: g("address.line2", DEFAULTS.address.line2),
      city: g("address.city", DEFAULTS.address.city),
      state: g("address.state", DEFAULTS.address.state),
      country: DEFAULTS.address.country,
    },
    socials: {
      instagram: g("socials.instagram", DEFAULTS.socials.instagram),
      tiktok: g("socials.tiktok", DEFAULTS.socials.tiktok),
      facebook: g("socials.facebook", DEFAULTS.socials.facebook),
    },
  };
}
