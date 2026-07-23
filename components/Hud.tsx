"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { hud as hudCopy, nav, profile } from "@/content";

/**
 * Fixed header. Tracks the band currently under the header strip to (a) invert
 * its own colours over dark grounds and (b) mark the matching nav link current.
 * The scroll-progress bar is scrubbed to page scroll, and unbound under reduced
 * motion. The CV button triggers the print CV.
 */
export function Hud() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const bands = Array.from(document.querySelectorAll<HTMLElement>(".band"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const band = entry.target as HTMLElement;
          document.body.classList.toggle("hud-light", band.dataset.hud === "light");
          if (band.id) setCurrent(band.id);
        }
      },
      { rootMargin: "-52px 0px -99% 0px" },
    );
    bands.forEach((band) => observer.observe(band));
    return () => {
      observer.disconnect();
      document.body.classList.remove("hud-light");
    };
  }, []);

  return (
    <header className="hud">
      <div className="hud__scrim" aria-hidden="true" />
      <span className="mono hud__name">{profile.name}</span>
      <nav className="hud__nav mono" aria-label="Sections">
        {nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={current === item.id ? "is-current" : undefined}
            aria-current={current === item.id ? "true" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="mono hud__cv"
        onClick={() => window.print()}
      >
        {hudCopy.cvLabel}
      </button>
      <motion.div
        className="hud__bar"
        aria-hidden="true"
        style={reduced ? undefined : { scaleX: scrollYProgress }}
      />
    </header>
  );
}
