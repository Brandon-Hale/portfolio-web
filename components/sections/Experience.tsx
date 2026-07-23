"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Band } from "@/components/Band";
import { Mark } from "@/components/Mark";
import { RichText } from "@/components/RichText";
import { SectionHead } from "@/components/SectionHead";
import { Tags } from "@/components/Tags";
import { roles, sections } from "@/content";
import type { Rich, Role } from "@/content/types";

function whenLabel(role: Role): Rich {
  if (role.whenLabel) return role.whenLabel;
  const start = role.start ?? "";
  const end = role.end ?? "Present";
  return `${start} — ${end}`;
}

function Poster({
  role,
  index,
  isLast,
}: {
  role: Role;
  index: number;
  isLast: boolean;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.55]);

  const scrub = !reduced && !isLast;
  const className = role.own ? "poster poster--own" : "poster";
  const style = { "--i": index } as React.CSSProperties;

  return (
    <motion.article
      ref={ref}
      className={className}
      style={scrub ? { ...style, scale, opacity } : style}
    >
      <div className="poster__top">
        <div className="mono poster__when">
          <b>
            <RichText value={whenLabel(role)} />
          </b>
          <span>{role.location}</span>
        </div>
        <Mark mark={role.mark} />
      </div>
      <h3 className="big poster__org">{role.org}</h3>
      <p className="poster__role">
        <RichText value={role.title} />
      </p>
      <ul className="poster__bullets">
        {role.bullets.map((bullet, i) => (
          <li key={i}>
            <RichText value={bullet} />
          </li>
        ))}
      </ul>
      <Tags tags={role.tags} />
    </motion.article>
  );
}

export function Experience() {
  return (
    <Band variant="ink" hud="light" id="experience" labelledby="experience-heading">
      <SectionHead id="experience" meta={sections.experience} />
      <div className="stack">
        {roles.map((role, i) => (
          <Poster
            key={role.id}
            role={role}
            index={i}
            isLast={i === roles.length - 1}
          />
        ))}
      </div>
    </Band>
  );
}
