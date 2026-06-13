import { Reveal } from "./Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
}

export function PageHeader({
  eyebrow,
  title,
  description,
  tone = "light",
}: PageHeaderProps) {
  const dark = tone === "dark";
  return (
    <section
      className={`${dark ? "bg-ink text-ivory" : "bg-cream text-ink"} pt-32 pb-16 lg:pt-36 lg:pb-20`}
    >
      <div className="wrap">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className={`eyebrow ${dark ? "text-gold-soft" : "text-gold"}`}>
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-4 text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {description && (
            <p
              className={`mt-5 max-w-2xl text-base leading-relaxed ${
                dark ? "text-ivory/70" : "text-muted"
              }`}
            >
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
