"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Props {
  quote: string;
  name: string;
  role: string;
  delay?: number;
}

export function TestimonialCard({ quote, name, role, delay = 0 }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      whileHover={reduce ? {} : { y: -6, transition: { duration: 0.4, ease: EASE } }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-ivory/10 bg-ivory/[0.03] p-8 transition-[border-color,box-shadow] duration-500 hover:border-ivory/20 hover:shadow-[0_32px_64px_-24px_rgba(247,243,234,0.12)]"
    >
      {/* Gold accent bar — draws down from top on hover */}
      <span className="absolute left-0 top-8 h-12 w-0.5 origin-top scale-y-0 rounded-r-full bg-gold transition-transform duration-500 ease-out group-hover:scale-y-100" />

      {/* Opening quote — breathes slightly on hover */}
      <div className="font-display text-5xl leading-none text-gold-bright transition-[transform,color] duration-400 group-hover:scale-[1.18] group-hover:text-gold origin-left inline-block">
        &ldquo;
      </div>

      <blockquote className="mt-2 flex-1 font-display text-xl italic leading-relaxed text-ivory/90">
        {quote}
      </blockquote>

      <figcaption className="mt-6 border-t border-ivory/10 pt-4 transition-[border-color] duration-300 group-hover:border-ivory/20">
        <p className="font-medium tracking-wide">{name}</p>
        <p className="mt-0.5 text-sm text-ivory/50 transition-colors duration-300 group-hover:text-ivory/65">
          {role}
        </p>
      </figcaption>
    </motion.figure>
  );
}
