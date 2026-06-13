import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "light" | "outlineLight";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-ink-soft",
  gold: "bg-gold-bright text-ink hover:bg-gold hover:text-ivory",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  light: "bg-ivory text-ink hover:bg-gold-bright",
  outlineLight:
    "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
};

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  arrow,
  className,
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className ?? ""}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    if (href.startsWith("http")) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={cls}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={cls}>
      {inner}
    </button>
  );
}
