import type { CSSProperties } from "react";

type Variant =
  | "ready-to-wear"
  | "fabrics"
  | "accessories"
  | "editorial"
  | "hero"
  | "wine";

const PALETTES: Record<Variant, { from: string; to: string; accent: string }> = {
  "ready-to-wear": { from: "#2a201b", to: "#5b2233", accent: "#d8b066" },
  fabrics: { from: "#7a571d", to: "#c79a4b", accent: "#fbe7bd" },
  accessories: { from: "#211e1b", to: "#3c2c2f", accent: "#cfa257" },
  editorial: { from: "#1f1a16", to: "#3a2a20", accent: "#caa05a" },
  hero: { from: "#15110f", to: "#2c211c", accent: "#c79a4b" },
  wine: { from: "#3a1422", to: "#6b1e3a", accent: "#e2c893" },
};

const LABELS: Record<Variant, string> = {
  "ready-to-wear": "Ready-to-Wear",
  fabrics: "Fabrics",
  accessories: "Accessories",
  editorial: "PowerFashionEmpire",
  hero: "Atelier",
  wine: "Collection",
};

/** Tiny deterministic hash so each piece gets a stable, unique composition. */
function hash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

interface ArtworkProps {
  variant?: Variant | string;
  seed?: string;
  label?: string;
  showLabel?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Generated editorial artwork — a bespoke, dependency-free placeholder.
 * Swap any product's `image` field with a real photo URL to override it.
 */
export function Artwork({
  variant = "editorial",
  seed = "powerfashion",
  label,
  showLabel = true,
  className,
  style,
}: ArtworkProps) {
  const palette = PALETTES[variant as Variant] ?? PALETTES.editorial;
  const fallbackLabel = LABELS[variant as Variant] ?? "PowerFashionEmpire";
  const r = hash(seed + variant);
  const r2 = hash(seed + "x");
  const uid = `art-${variant}-${Math.floor(r * 1e6)}`;

  const cx = 30 + r * 50; // 30–80
  const cy = 22 + r2 * 46; // 22–68
  const ring = 26 + r * 16; // ring radius
  const rot = Math.round(-18 + r2 * 36);

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={style}
      role="img"
      aria-label={`${label ?? fallbackLabel} — PowerFashionEmpire`}
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="34%" r="70%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.28" />
          <stop offset="60%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-grain`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="400" height="500" fill={`url(#${uid}-g)`} />

      {/* editorial line composition */}
      <g
        stroke={palette.accent}
        fill="none"
        strokeWidth="1"
        opacity="0.4"
        transform={`rotate(${rot} ${cx * 4} ${cy * 5})`}
      >
        <circle cx={cx * 4} cy={cy * 5} r={ring * 4} />
        <circle cx={cx * 4} cy={cy * 5} r={ring * 4 - 26} opacity="0.6" />
        <line x1="0" y1={cy * 5 + 60} x2="400" y2={cy * 5 - 40} opacity="0.4" />
      </g>

      <rect width="400" height="500" fill={`url(#${uid}-glow)`} />

      {/* monogram */}
      <text
        x="200"
        y="310"
        textAnchor="middle"
        fontFamily="Cormorant, Georgia, serif"
        fontSize="120"
        fontStyle="italic"
        fill={palette.accent}
        opacity="0.12"
      >
        PFE
      </text>

      {/* subtle textile grain */}
      <rect
        width="400"
        height="500"
        filter={`url(#${uid}-grain)`}
        opacity="0.06"
      />

      {showLabel && (
        <text
          x="28"
          y="468"
          fontFamily="Montserrat, system-ui, sans-serif"
          fontSize="13"
          letterSpacing="3"
          fill={palette.accent}
          opacity="0.85"
        >
          {(label ?? fallbackLabel).toUpperCase()}
        </text>
      )}
    </svg>
  );
}
