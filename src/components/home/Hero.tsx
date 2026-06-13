"use client";

import { motion, useReducedMotion, useMotionValue, useSpring, useTransform, type Variants } from "motion/react";
import { Artwork } from "@/components/ui/Artwork";
import { Button } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MagneticWrap";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + i * 0.12, ease: EASE },
  }),
};

export function Hero() {
  const reduce = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 30, mass: 1 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 30, mass: 1 });
  const bgX = useTransform(smoothX, [0, 1], [-8, 8]);
  const bgY = useTransform(smoothY, [0, 1], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <section
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-ink text-ivory"
      onMouseMove={handleMouseMove}
    >
      {/* Background artwork */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 scale-[1.1]"
          style={reduce ? {} : { x: bgX, y: bgY }}
        >
          <Artwork
            variant="hero"
            seed="powerfashion-hero"
            showLabel={false}
            className={`h-full w-full ${reduce ? "" : "animate-kenburns"}`}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
      </div>

      <div className="wrap relative z-10 py-24 sm:py-28">
        <div className="max-w-3xl">
          {/* Eyebrow — tighter tracking on mobile to prevent wrap */}
          <motion.p
            custom={0}
            variants={rise}
            initial={reduce ? undefined : "hidden"}
            animate="show"
            className="eyebrow flex items-center gap-3 text-gold-soft tracking-[0.1em] sm:tracking-[0.28em]"
          >
            <span className="h-px w-6 flex-none bg-gold-bright sm:w-8" />
            Luxury Fashion House · Nsit Ibom
          </motion.p>

          <motion.h1
            custom={1}
            variants={rise}
            initial={reduce ? undefined : "hidden"}
            animate="show"
            className="mt-5 font-display text-[clamp(2.8rem,9vw,7rem)] font-medium leading-[0.95]"
          >
            Wear Your
            <span className="block italic text-gold-bright">Power.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={rise}
            initial={reduce ? undefined : "hidden"}
            animate="show"
            className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/75 sm:text-base sm:mt-6 lg:text-lg"
          >
            Ready-to-wear, bespoke tailoring and rare fabrics — hand-finished in
            Nsit Ibom and delivered nationwide. Dressing for those who arrive with
            intention.
          </motion.p>

          <motion.div
            custom={3}
            variants={rise}
            initial={reduce ? undefined : "hidden"}
            animate="show"
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <MagneticWrap strength={0.12}>
              <Button href="/shop" variant="gold" arrow>
                Explore the Shop
              </Button>
            </MagneticWrap>
            <MagneticWrap strength={0.1}>
              <Button href="/bespoke" variant="outlineLight">
                Book a Fitting
              </Button>
            </MagneticWrap>
          </motion.div>

          {/* Stats — tighter on mobile */}
          <motion.div
            custom={4}
            variants={rise}
            initial={reduce ? undefined : "hidden"}
            animate="show"
            className="mt-10 grid grid-cols-3 gap-x-3 border-t border-ivory/15 pt-6 sm:gap-x-8 sm:pt-7"
          >
            {[
              { k: "12+", v: "Years of craft" },
              { k: "3-Day", v: "Delivery" },
              { k: "500+", v: "Bespoke clients" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-2xl text-gold-bright sm:text-3xl">{s.k}</p>
                <p className="mt-0.5 text-[0.6rem] uppercase tracking-[0.06em] text-ivory/60 sm:text-xs sm:tracking-[0.14em]">
                  {s.v}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
