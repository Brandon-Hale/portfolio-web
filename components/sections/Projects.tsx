"use client";

import { motion, useReducedMotion } from "motion/react";
import { Band } from "@/components/Band";
import { Mark } from "@/components/Mark";
import { RichText } from "@/components/RichText";
import { SectionHead } from "@/components/SectionHead";
import { Tags } from "@/components/Tags";
import { projects, sections, ui } from "@/content";
import type { Project } from "@/content/types";
import { formatRange } from "@/lib/dates";
import { OUT } from "@/lib/motion";

function RowInner({ project }: { project: Project }) {
  return (
    <>
      <div className="mono row__top">
        <Mark mark={project.mark} small />
        <span>
          <RichText value={formatRange(project.start, project.end)} />
        </span>
        <span>
          <RichText value={project.kind} />
        </span>
        <span className="row__go">{ui.visit}</span>
      </div>
      <h3 className="big row__name">
        <RichText value={project.name} />
      </h3>
      <p className="row__blurb">
        <RichText value={project.blurb} />
      </p>
      <Tags tags={project.tags} />
    </>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  const href = project.href ?? "#";

  if (reduced) {
    return (
      <a className="row" href={href}>
        <RowInner project={project} />
      </a>
    );
  }

  return (
    <motion.a
      className="row"
      href={href}
      data-animate
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: OUT }}
    >
      <RowInner project={project} />
    </motion.a>
  );
}

export function Projects() {
  return (
    <Band variant="ice" hud="dark" id="projects" labelledby="projects-heading">
      <SectionHead id="projects" meta={sections.projects} />
      <div className="rows">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
    </Band>
  );
}
