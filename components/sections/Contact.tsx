"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type MotionProps } from "motion/react";
import { Band } from "@/components/Band";
import { RichText } from "@/components/RichText";
import { contact, profile, sections } from "@/content";
import type { ContactLinkKey } from "@/content";
import { OUT } from "@/lib/motion";

function hrefFor(key: ContactLinkKey): { href: string; external: boolean } {
  switch (key) {
    case "email":
      return { href: `mailto:${profile.email}`, external: false };
    case "github":
      return { href: profile.github, external: true };
    case "linkedin":
      return { href: profile.linkedin, external: true };
  }
}

export function Contact() {
  const reduced = useReducedMotion();
  const reveal: MotionProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 26 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.7, ease: OUT },
      };

  return (
    <Band variant="ink" hud="light" id="contact" labelledby="contact-heading">
      <motion.div className="head" data-animate {...reveal}>
        <span className="mono">{sections.contact.eyebrow}</span>
      </motion.div>

      <motion.h2 className="big shout" id="contact-heading" data-animate {...reveal}>
        {contact.headlineLines.map((line, i) => (
          <Fragment key={i}>
            {i > 0 ? <br /> : null}
            <RichText value={line} />
          </Fragment>
        ))}
      </motion.h2>

      <motion.p
        className="hero__lede"
        style={{ marginBottom: "clamp(2rem, 5vw, 3rem)" }}
        data-animate
        {...reveal}
      >
        <RichText value={contact.lede} />
      </motion.p>

      <motion.div className="links" data-animate {...reveal}>
        {contact.links.map((link) => {
          const { href, external } = hrefFor(link.key);
          return (
            <a
              key={link.key}
              className="link"
              href={href}
              {...(external ? { target: "_blank", rel: "noopener" } : {})}
            >
              {link.label}
            </a>
          );
        })}
        <button type="button" className="link" onClick={() => window.print()}>
          {contact.cvLabel}
        </button>
      </motion.div>

      <div className="colophon mono">
        {contact.colophon.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </Band>
  );
}
