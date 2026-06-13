import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      <p className="eyebrow text-gold-bright">Error 404</p>
      <h1 className="mt-4 font-display text-6xl sm:text-7xl">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">
        The piece you&rsquo;re looking for may have sold out or moved. Let&rsquo;s
        get you back to something beautiful.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-8 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft"
      >
        Back to home
      </Link>
    </section>
  );
}
