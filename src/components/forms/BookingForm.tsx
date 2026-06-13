"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { useSettings } from "@/context/SettingsContext";
import { createBooking } from "@/actions/bookings";

const SERVICES = [
  "Bespoke Agbada / Kaftan",
  "Evening Gown",
  "Senator Set",
  "Aso-Ebi (Group)",
  "Bridal",
  "Other",
];

const field =
  "w-full rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

export function BookingForm() {
  const s = useSettings();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: SERVICES[0],
    date: "",
    notes: "",
  });

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const msg = [
      "Hello PowerFashionEmpire, I'd like to book a bespoke appointment.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.date ? `Preferred date: ${form.date}` : "",
      form.notes ? `Notes: ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await createBooking({
        name: form.name,
        phone: form.phone,
        service: form.service,
        date: form.date || undefined,
        notes: form.notes || undefined,
      });
    } catch {
      /* still hand off to WhatsApp even if saving fails */
    }
    window.open(waLink(msg, s.whatsapp), "_blank", "noopener,noreferrer");
    setBusy(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-ivory p-10 text-center text-ink">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gold-bright/20 text-gold">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-2xl">Request sent</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          We&rsquo;ve opened WhatsApp with your details. Our atelier will confirm
          your appointment shortly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 cursor-pointer text-sm font-medium uppercase tracking-wider text-gold hover:underline"
        >
          Book another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-line bg-ivory p-6 text-ink shadow-[var(--shadow-soft)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={labelCls}>
            Full name
          </label>
          <input
            id="bk-name"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="bk-phone" className={labelCls}>
            Phone / WhatsApp
          </label>
          <input
            id="bk-phone"
            required
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="+234 ..."
            className={field}
          />
        </div>
        <div>
          <label htmlFor="bk-service" className={labelCls}>
            What are we making?
          </label>
          <select
            id="bk-service"
            value={form.service}
            onChange={update("service")}
            className={`${field} cursor-pointer`}
          >
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="bk-date" className={labelCls}>
            Preferred date
          </label>
          <input
            id="bk-date"
            type="date"
            value={form.date}
            onChange={update("date")}
            className={`${field} cursor-pointer`}
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="bk-notes" className={labelCls}>
          Tell us about the occasion
        </label>
        <textarea
          id="bk-notes"
          rows={4}
          value={form.notes}
          onChange={update("notes")}
          placeholder="Event, style inspiration, colours, timeline..."
          className={`${field} resize-none`}
        />
      </div>
      <button
        type="submit"
        disabled={busy}
        className="mt-6 w-full cursor-pointer rounded-full bg-ink px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60"
      >
        {busy ? "Sending…" : "Request appointment"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        We&rsquo;ll confirm via WhatsApp — no payment required to book.
      </p>
    </form>
  );
}
