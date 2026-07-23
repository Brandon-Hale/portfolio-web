"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { OUT } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** Fraction of the element that must be in view before it reveals. */
  amount?: number;
}

/**
 * Fade-and-lift on enter, once. Under reduced motion it renders a plain, fully
 * visible element. With motion, the element carries an inline hidden state that
 * the <noscript> and print rules override, so a JS-less or printed page shows
 * everything (BRIEF §6, §9).
 */
export function Reveal({
  children,
  className,
  style,
  id,
  amount = 0.15,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} style={style} id={id}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      id={id}
      data-animate
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, ease: OUT }}
    >
      {children}
    </motion.div>
  );
}
