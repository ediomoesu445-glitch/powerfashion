import { Reveal } from "./Reveal";

interface SectionLabelProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionLabel({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: SectionLabelProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";
  return (
    <Reveal
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`flex items-center gap-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-gold" />
        <span className={`eyebrow ${isLight ? "text-gold-soft" : "text-gold"}`}>
          {eyebrow}
        </span>
      </div>
      <h2
        className={`mt-4 font-display text-4xl sm:text-5xl ${
          isLight ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            isLight ? "text-ivory/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
