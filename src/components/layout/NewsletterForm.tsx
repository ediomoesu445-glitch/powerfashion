"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    // Wire to your email provider (Mailchimp / Brevo / Resend) here.
    setDone(true);
    setEmail("");
  };

  if (done) {
    return (
      <p className="flex items-center gap-2 text-sm text-gold-soft">
        <Check className="h-4 w-4" /> You&rsquo;re on the list — welcome to PowerFashionEmpire.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-md items-center">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        className="h-12 w-full rounded-l-full border border-ivory/25 bg-transparent px-5 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold-bright focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="grid h-12 w-14 shrink-0 cursor-pointer place-items-center rounded-r-full bg-gold-bright text-ink transition-colors hover:bg-gold hover:text-ivory"
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}
