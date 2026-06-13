"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Props {
  n: string;
  t: string;
  d: string;
  delay?: number;
}

export function BespokeStep({ n, t, d, delay = 0 }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className="group flex cursor-default gap-4"
    >
      {/* Gold number — scales and glows on hover */}
      <span
        className="font-display text-2xl text-gold inline-block origin-left transition-[transform,text-shadow] duration-300
          group-hover:scale-[1.18]
          group-hover:[text-shadow:0_0_28px_rgba(169,128,47,0.55)]"
      >
        {n}
      </span>

      {/* Text block with drawing left border */}
      <div className="relative pl-4">
        <span className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 rounded-full bg-gold/50 transition-transform duration-500 ease-out group-hover:scale-y-100" />
        <h3 className="font-display text-xl transition-colors duration-300 group-hover:text-gold">
          {t}
        </h3>
        <p className="mt-1 text-sm text-muted">{d}</p>
      </div>
    </motion.div>
  );
}
