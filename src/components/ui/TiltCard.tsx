"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

interface TiltCardProps {
  children: ReactNode;
  depth?: number;
}

export function TiltCard({ children, depth = 7 }: TiltCardProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotX = useSpring(rx, { stiffness: 260, damping: 30 });
  const rotY = useSpring(ry, { stiffness: 260, damping: 30 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-py * depth * 2);
    ry.set(px * depth * 2);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      ref={ref}
      style={{ perspective: "1000px" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div style={reduce ? {} : { rotateX: rotX, rotateY: rotY }}>
        {children}
      </motion.div>
    </div>
  );
}
