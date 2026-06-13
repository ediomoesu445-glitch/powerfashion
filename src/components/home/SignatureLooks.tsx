"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

const looks = [
  {
    href: "/shop?category=ready-to-wear",
    tag: "Western Formals",
    name: "The Continental",
    desc: "Double-breasted suiting with gold chain lapel detail",
    // → save your grey-suit photo as: public/lookbook/grey-suit.jpg
    image: "/lookbook/grey-suit.jpg",
    fallback: "linear-gradient(160deg,#c5cdd6 0%,#8a9baa 40%,#3d4f5e 100%)",
  },
  {
    href: "/bespoke",
    tag: "Nigerian Traditional",
    name: "Senator Series",
    desc: "Premium embroidered senator sets in hand-selected fabrics",
    // → save your senator-outfit photo as: public/lookbook/senator-set.jpg
    image: "/lookbook/senator-set.jpg",
    fallback: "linear-gradient(160deg,#e0d4be 0%,#b8a68a 40%,#7a6550 100%)",
  },
  {
    href: "/bespoke",
    tag: "Ceremonial",
    name: "Royal Agbada",
    desc: "Hand-embroidered agbada for the grandest occasions",
    // → save your agbada close-up photo as: public/lookbook/royal-agbada.jpg
    image: "/lookbook/royal-agbada.jpg",
    fallback: "linear-gradient(160deg,#b5a898 0%,#857565 40%,#4a3e35 100%)",
  },
];

const DiamondGrid = () => (
  <svg
    className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
    aria-hidden="true"
  >
    <defs>
      <pattern id="sig-grid" patternUnits="userSpaceOnUse" width="14" height="14">
        <path d="M7,0 L14,7 L7,14 L0,7 Z" fill="none" stroke="white" strokeWidth="0.7" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#sig-grid)" />
  </svg>
);

type Look = (typeof looks)[number];

function LookItem({
  look,
  className = "",
  style,
}: {
  look: Look;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Link
      href={look.href}
      className={`group relative flex flex-col overflow-hidden rounded-xl ${className}`}
      style={{ background: look.fallback, ...style }}
    >
      <Image
        src={look.image}
        alt={look.name}
        fill
        sizes="(max-width: 768px) 72vw, 320px"
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <DiamondGrid />
      <span className="absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-500 ease-out group-hover:w-full" />
      <span className="absolute bottom-0 right-0 h-[2px] w-0 bg-gold transition-all duration-500 ease-out group-hover:w-full" />
      <div className="relative z-10 p-3 md:p-4">
        <span className="inline-block rounded-full bg-black/40 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold-bright backdrop-blur-sm">
          {look.tag}
        </span>
      </div>
      <div className="relative z-10 flex-1" />
      <div
        className="relative z-10 p-3 md:p-5"
        style={{
          background: "linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0) 100%)",
        }}
      >
        <p className="font-display text-sm font-medium leading-tight text-ivory md:text-xl">
          {look.name}
        </p>
        <p className="mt-1 text-[0.62rem] leading-snug text-ivory/60 md:text-xs">
          {look.desc}
        </p>
        <span className="mt-2 inline-flex items-center gap-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-gold-bright opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:text-[0.65rem]">
          View <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </Link>
  );
}

const titleComponent = (
  <div className="mb-4 text-ivory">
    <span className="inline-block text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold-bright">
      Signature Looks
    </span>
    <h2 className="mt-3 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[0.95] text-ivory">
      Three silhouettes.
      <br />
      <span className="italic text-gold-bright">One house.</span>
    </h2>
    <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ivory/60">
      From Nsit Ibom to grand occasions — every piece made to command the
      room you walk into.
    </p>
  </div>
);

export function SignatureLooks() {
  return (
    <section className="bg-ink overflow-hidden">
      {/* Mobile: stacked title + horizontal scroll strip */}
      <div className="md:hidden py-16">
        <div className="px-6 text-center">{titleComponent}</div>
        <div
          className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-8 px-6"
          style={{ scrollbarWidth: "none" }}
        >
          {looks.map((look) => (
            <LookItem
              key={look.name}
              look={look}
              className="flex-none snap-start aspect-[2/3]"
              style={{ width: "72vw" }}
            />
          ))}
        </div>
      </div>

      {/* Desktop: full perspective scroll animation */}
      <div className="hidden md:block">
        <ContainerScroll titleComponent={titleComponent}>
          <div className="grid h-full grid-cols-3 gap-2 p-2">
            {looks.map((look) => (
              <LookItem key={look.name} look={look} className="h-full" />
            ))}
          </div>
        </ContainerScroll>
      </div>
    </section>
  );
}
