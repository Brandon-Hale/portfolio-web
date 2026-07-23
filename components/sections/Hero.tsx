"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { Band } from "@/components/Band";
import { RichText } from "@/components/RichText";
import { hero as heroCopy, profile } from "@/content";
import { OUT } from "@/lib/motion";

const metaContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const metaItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: OUT } },
};

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);

  const words = profile.name.split(" ");
  const meta = [profile.role, profile.location, profile.availability];

  if (reduced) {
    return (
      <Band variant="ice" hud="dark" className="hero" labelledby="hero-name">
        <div className="hero__inner">
          <div className="mono hero__meta">
            {meta.map((value, i) => (
              <span key={i}>
                <RichText value={value} />
              </span>
            ))}
          </div>
          <h1 className="big" id="hero-name">
            {words.map((word) => (
              <span key={word}>
                <i>{word}</i>
              </span>
            ))}
          </h1>
          <div className="hero__foot">
            <div>
              <p className="hero__tag">{profile.tagline}</p>
              <p className="hero__lede">
                <RichText value={profile.lede} />
              </p>
            </div>
            <span className="mono scrollcue">
              <i />
              {heroCopy.scrollCue}
            </span>
          </div>
        </div>
      </Band>
    );
  }

  return (
    <Band variant="ice" hud="dark" className="hero" labelledby="hero-name" ref={ref}>
      <motion.div className="hero__inner" style={{ y, opacity }}>
        <motion.div
          className="mono hero__meta"
          variants={metaContainer}
          initial="hidden"
          animate="show"
        >
          {meta.map((value, i) => (
            <motion.span key={i} variants={metaItem} data-animate>
              <RichText value={value} />
            </motion.span>
          ))}
        </motion.div>

        <h1 className="big" id="hero-name">
          {words.map((word, i) => (
            <span key={word}>
              <motion.i
                data-animate
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: i * 0.08, ease: OUT }}
              >
                {word}
              </motion.i>
            </span>
          ))}
        </h1>

        <motion.div
          className="hero__foot"
          data-animate
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: OUT }}
        >
          <div>
            <p className="hero__tag">{profile.tagline}</p>
            <p className="hero__lede">
              <RichText value={profile.lede} />
            </p>
          </div>
          <span className="mono scrollcue">
            <i />
            {heroCopy.scrollCue}
          </span>
        </motion.div>
      </motion.div>
    </Band>
  );
}
