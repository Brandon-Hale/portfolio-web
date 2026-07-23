import { projects, sections, ui } from "@/content";
import { formatRange } from "@/lib/dates";
import { targetProps } from "@/lib/links";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";
import { Tag } from "../Tag";

export function Projects() {
  return (
    <SectionShell id="projects" meta={sections.projects}>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal key={project.id} index={index}>
            <Panel as="article" lift={project.href !== undefined} className="project">
              <header className="project__head">
                <h3 className="text-h3 project__name">
                  <RichText value={project.name} />
                </h3>
                <p className="project__role mono">
                  <RichText value={project.role} />
                </p>
                <p className="project__meta mono">
                  <RichText value={project.kind} />
                  {" · "}
                  {formatRange(project.start, project.end)}
                </p>
              </header>
              <p className="text-body-s project__blurb">
                <RichText value={project.blurb} />
              </p>
              <ul className="tag-list project__tags">
                {project.tags.map((tag, tagIndex) => (
                  <Tag key={tagIndex}>
                    <RichText value={tag} />
                  </Tag>
                ))}
              </ul>
              {project.href !== undefined && (
                <a
                  className="project__link mono"
                  href={project.href}
                  {...targetProps(project.href)}
                >
                  {ui.visit}
                </a>
              )}
            </Panel>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
