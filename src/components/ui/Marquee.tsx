interface MarqueeProps {
  items: string[];
  className?: string;
}

/** Infinite horizontal marquee (pure CSS, pauses for reduced-motion). */
export function Marquee({ items, className }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className ?? ""}`} aria-hidden="true">
      <div className="flex w-max animate-marquee items-center">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 font-display text-2xl italic text-ivory/85 sm:text-3xl">
              {item}
            </span>
            <span className="text-gold-bright">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
