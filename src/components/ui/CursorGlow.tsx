"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CursorGlow() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);

  // Dot — snappy
  const dotX = useSpring(rawX, { stiffness: 600, damping: 40, mass: 0.4 });
  const dotY = useSpring(rawY, { stiffness: 600, damping: 40, mass: 0.4 });

  // Ring — lags for trailing feel
  const ringX = useSpring(rawX, { stiffness: 160, damping: 26, mass: 0.6 });
  const ringY = useSpring(rawY, { stiffness: 160, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setMounted(true);
    document.documentElement.classList.add("cursor-none");

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      setHovering(!!el?.closest('a, button, [role="button"], [tabindex="0"]'));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("cursor-none");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, rawX, rawY]);

  if (!mounted || reduce) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Gold dot */}
      <motion.span
        className="absolute left-0 top-0 rounded-full bg-gold"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovering ? 5 : 4,
          height: hovering ? 5 : 4,
          opacity: visible ? 0.85 : 0,
          transition:
            "width 0.2s cubic-bezier(0.22,1,0.36,1), height 0.2s cubic-bezier(0.22,1,0.36,1), opacity 0.15s",
        }}
      />
      {/* Trailing ring */}
      <motion.span
        className="absolute left-0 top-0 rounded-full border border-gold/40"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovering ? 36 : 22,
          height: hovering ? 36 : 22,
          opacity: visible ? (hovering ? 0.5 : 0.28) : 0,
          backgroundColor: "transparent",
          transition:
            "width 0.4s cubic-bezier(0.22,1,0.36,1), height 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.2s",
        }}
      />
    </div>
  );
}
