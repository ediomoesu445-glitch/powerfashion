interface LogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * PFE luxury seal — interlocking monogram.
 * P bowl at x=14–34, F stem at x=26 (through P bowl), E stem at x=38 (through F bar).
 * Uses currentColor — set via Tailwind text-* utilities.
 */
export function LogoMark({ size = 36, className = "" }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern id="pfe-grid" patternUnits="userSpaceOnUse" width="6" height="6">
          <path d="M3,0 L6,3 L3,6 L0,3 Z" fill="none" stroke="currentColor" strokeWidth="0.45" />
        </pattern>
        <clipPath id="pfe-ring-clip">
          <circle cx="36" cy="36" r="25.8" />
        </clipPath>
      </defs>

      {/* ── Outer ring */}
      <circle cx="36" cy="36" r="32" stroke="currentColor" strokeWidth="1.6" />

      {/* ── Cardinal diamond accents N / E / S / W */}
      <path d="M36,1.5 L37.9,4 L36,6.5 L34.1,4 Z" fill="currentColor" />
      <path d="M65.5,36 L68,34.1 L70.5,36 L68,37.9 Z" fill="currentColor" />
      <path d="M36,65.5 L37.9,68 L36,70.5 L34.1,68 Z" fill="currentColor" />
      <path d="M1.5,36 L4,34.1 L6.5,36 L4,37.9 Z" fill="currentColor" />

      {/* ── Dot marks at 45° diagonals */}
      <circle cx="58.6" cy="13.4" r="1.2" fill="currentColor" opacity="0.55" />
      <circle cx="13.4" cy="13.4" r="1.2" fill="currentColor" opacity="0.55" />
      <circle cx="58.6" cy="58.6" r="1.2" fill="currentColor" opacity="0.55" />
      <circle cx="13.4" cy="58.6" r="1.2" fill="currentColor" opacity="0.55" />

      {/* ── 8 radial tick marks at 22.5° intervals */}
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(22.5,36,36)" />
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(67.5,36,36)" />
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(112.5,36,36)" />
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(157.5,36,36)" />
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(202.5,36,36)" />
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(247.5,36,36)" />
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(292.5,36,36)" />
      <line x1="65" y1="36" x2="67" y2="36" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(337.5,36,36)" />

      {/* ── Inner ring */}
      <circle cx="36" cy="36" r="26.8" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />

      {/* ── Diamond grid texture (clipped to inner ring) */}
      <rect x="0" y="0" width="72" height="72" fill="url(#pfe-grid)" clipPath="url(#pfe-ring-clip)" opacity="0.13" />

      {/* ── P: stem + curved bowl (bowl right-edge at x=26, max extent ~x=34) */}
      <path
        d="M14,56 V17 H26 C34,17 34,36 26,36 H14"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="10.5" y1="56" x2="17.5" y2="56" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />

      {/* ── F: stem at x=26 — intercepts through P's bowl junction */}
      <path
        d="M26,56 V17 H46 M26,36 H41"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="22.5" y1="56" x2="29.5" y2="56" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />

      {/* ── E: stem at x=38 — intercepts through F's bars (F top bar x=26–46) */}
      <path
        d="M56,17 H38 V56 H56 M38,36 H52"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Semi-transparent PFE watermark overlay for bottom-right of images.
 * Parent must have position:relative.
 */
export function PFWatermark() {
  return (
    <span
      className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 select-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]"
      aria-hidden="true"
    >
      <svg width="40" height="40" viewBox="0 0 72 72" fill="none">
        <circle cx="36" cy="36" r="32" stroke="white" strokeWidth="1.6" opacity="0.8" />
        <path d="M36,1.5 L37.9,4 L36,6.5 L34.1,4 Z" fill="white" opacity="0.8" />
        <path d="M65.5,36 L68,34.1 L70.5,36 L68,37.9 Z" fill="white" opacity="0.8" />
        <path d="M36,65.5 L37.9,68 L36,70.5 L34.1,68 Z" fill="white" opacity="0.8" />
        <path d="M1.5,36 L4,34.1 L6.5,36 L4,37.9 Z" fill="white" opacity="0.8" />
        <circle cx="58.6" cy="13.4" r="1.2" fill="white" opacity="0.5" />
        <circle cx="13.4" cy="13.4" r="1.2" fill="white" opacity="0.5" />
        <circle cx="58.6" cy="58.6" r="1.2" fill="white" opacity="0.5" />
        <circle cx="13.4" cy="58.6" r="1.2" fill="white" opacity="0.5" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(22.5,36,36)" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(67.5,36,36)" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(112.5,36,36)" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(157.5,36,36)" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(202.5,36,36)" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(247.5,36,36)" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(292.5,36,36)" />
        <line x1="65" y1="36" x2="67" y2="36" stroke="white" strokeWidth="0.75" strokeLinecap="round" opacity="0.45" transform="rotate(337.5,36,36)" />
        <circle cx="36" cy="36" r="26.8" stroke="white" strokeWidth="0.6" opacity="0.4" />
        {/* P */}
        <path d="M14,56 V17 H26 C34,17 34,36 26,36 H14" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
        <line x1="10.5" y1="56" x2="17.5" y2="56" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
        {/* F */}
        <path d="M26,56 V17 H46 M26,36 H41" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
        <line x1="22.5" y1="56" x2="29.5" y2="56" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
        {/* E */}
        <path d="M56,17 H38 V56 H56 M38,36 H52" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      </svg>
    </span>
  );
}
