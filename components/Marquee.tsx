"use client";

import { useReducedMotion } from "motion/react";

/**
 * Decorative ticker on the ink ground. aria-hidden — the skills section carries
 * the real content. Under reduced motion the track does not animate.
 */
export function Marquee({ items }: { items: string[] }) {
  const reduced = useReducedMotion();
  const track = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee__track${reduced ? " marquee__track--static" : ""}`}>
        {track.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee__item mono">
            {item}
            <span className="marquee__dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
