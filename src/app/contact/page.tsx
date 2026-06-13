import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit PowerFashionEmpire in Nsit Ibom, Akwa Ibom, or reach us by phone, email or WhatsApp.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const s = await getSettings();
  const details = [
    {
      icon: MapPin,
      label: "Visit the studio",
      value: `${s.address.line1}, ${s.address.line2}, ${s.address.city}, ${s.address.state}`,
    },
    { icon: Clock, label: "Opening hours", value: s.hours },
    { icon: Phone, label: "Call us", value: s.phoneDisplay },
    { icon: Mail, label: "Email", value: s.email },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact"
        description="Questions, custom orders or collaborations — we'd love to hear from you."
      />

      <section className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <Reveal>
            <div className="space-y-6">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-gold">
                    <d.icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="eyebrow text-muted">{d.label}</p>
                    <p className="mt-1 text-ink">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={waLink(`Hello PowerFashionEmpire!`, s.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 overflow-hidden rounded-xl border border-line">
              <iframe
                title="PowerFashionEmpire location, Nsit Ibom"
                src="https://www.openstreetmap.org/export/embed.html?bbox=7.90%2C5.00%2C8.00%2C5.06&layer=mapnik&marker=5.0377%2C7.9128"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
