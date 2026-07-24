import { projects, sections } from "@/content";
import { formatRange } from "@/lib/dates";
import { targetProps } from "@/lib/links";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";
import { Tag } from "../Tag";

export function Projects() {
  return (
    <SectionShell id="projects" meta={sections.projects}>
      <ol className="project-rows">
        {projects.map((project, index) => (
          <Reveal key={project.id} as="li" index={index} className="project">
            <h3 className="text-h3 project__name">
              {project.href !== undefined ? (
                <a
                  className="project__link"
                  href={project.href}
                  {...targetProps(project.href)}
                >
                  <RichText value={project.name} />
                  <span className="project__arrow" aria-hidden="true">
                    {" →"}
                  </span>
                </a>
              ) : (
                <RichText value={project.name} />
              )}
            </h3>
            <p className="project__meta mono">
              <span>
                <RichText value={project.role} />
              </span>
              {" · "}
              <span>
                <RichText value={project.kind} />
              </span>
              {" · "}
              <span className="project__dates">
                {formatRange(project.start, project.end)}
              </span>
            </p>
            <ul className="tag-list project__tags">
              {project.tags.map((tag, tagIndex) => (
                <Tag key={tagIndex}>
                  <RichText value={tag} />
                </Tag>
              ))}
            </ul>
            <p className="text-body-s project__blurb">
              <RichText value={project.blurb} />
            </p>
          </Reveal>
        ))}
      </ol>
    </SectionShell>
  );
}
