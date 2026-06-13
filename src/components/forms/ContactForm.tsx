"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { useSettings } from "@/context/SettingsContext";
import { createInquiry } from "@/actions/inquiries";

const field =
  "w-full rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

export function ContactForm() {
  const s = useSettings();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const msg = [
      "Hello PowerFashionEmpire,",
      "",
      form.message,
      "",
      `— ${form.name}${form.email ? ` (${form.email})` : ""}`,
    ].join("\n");
    try {
      await createInquiry({
        name: form.name,
        email: form.email || undefined,
        message: form.message,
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
      <div className="flex flex-col items-center rounded-2xl border border-line bg-ivory p-10 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gold-bright/20 text-gold">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-2xl">Message on its way</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          We&rsquo;ve opened WhatsApp with your message. We typically reply within
          a few hours.
        </p>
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
          <label htmlFor="ct-name" className={labelCls}>
            Name
          </label>
          <input
            id="ct-name"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="ct-email" className={labelCls}>
            Email
          </label>
          <input
            id="ct-email"
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@email.com"
            className={field}
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="ct-message" className={labelCls}>
          Message
        </label>
        <textarea
          id="ct-message"
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="How can we help?"
          className={`${field} resize-none`}
        />
      </div>
      <button
        type="submit"
        disabled={busy}
        className="mt-6 w-full cursor-pointer rounded-full bg-ink px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60"
      >
        {busy ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
