"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  /** Index within a staggered group. Multiplied by 70ms. */
  index?: number;
  as?: "div" | "li";
  className?: string;
}

/**
 * Fade and lift on enter, once. Under reduced motion — and before Motion has
 * loaded — the plain element renders at its final state, so a failed animation
 * library can never blank the page.
 */
export function Reveal({
  children,
  index = 0,
  as = "div",
  className = "",
}: RevealProps) {
  const reduced = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  if (reduced) {
    const Plain = as === "li" ? "li" : "div";
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Component
      className={className}
      data-animate=""
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.38,
        ease: [0.2, 0.7, 0.2, 1],
        delay: index * 0.07,
      }}
    >
      {children}
    </Component>
  );
}
