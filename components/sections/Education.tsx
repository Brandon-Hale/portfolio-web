import { certifications, degrees, programs, sections, ui } from "@/content";
import { formatMonth, formatRange } from "@/lib/dates";
import { targetProps } from "@/lib/links";
import { Bullet } from "../Bullet";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";
import { Tag } from "../Tag";
import type { Education as Degree } from "@/content/types";

function degreeDates({ start, end, expected }: Degree): string {
  const finish = expected ? `${ui.expected} ${formatMonth(end)}` : formatMonth(end);
  if (start === undefined) return finish;
  return expected ? `${formatMonth(start)} — ${finish}` : formatRange(start, end);
}

export function Education() {
  return (
    <SectionShell id="education" meta={sections.education} ground="accent">
      <ul className="edu-list">
        {degrees.map((degree, index) => (
          <Reveal key={degree.org} as="li" index={index}>
            <Panel as="article" className="edu">
              <header className="edu__head">
                <div>
                  <h3 className="text-h3 edu__org">{degree.org}</h3>
                  <p className="edu__award mono">
                    <RichText value={degree.award} />
                  </p>
                </div>
                <div className="edu__meta">
                  <p className="edu__when mono">{degreeDates(degree)}</p>
                  {degree.location !== undefined && (
                    <p className="edu__location mono">{degree.location}</p>
                  )}
                </div>
              </header>

              <dl className="edu__facts">
                <div className="edu__fact">
                  <dt className="edu__fact-key mono">
                    {ui.concentrationsLabel}
                  </dt>
                  <dd className="edu__fact-value text-body-s">
                    {degree.concentrations.join(" · ")}
                  </dd>
                </div>
                {degree.cwa !== undefined && (
                  <div className="edu__fact">
                    <dt className="edu__fact-key mono">{ui.cwaLabel}</dt>
                    <dd className="edu__fact-value text-body-s">
                      <RichText value={degree.cwa} />
                    </dd>
                  </div>
                )}
                {degree.coursework !== undefined && (
                  <div className="edu__fact">
                    <dt className="edu__fact-key mono">{ui.courseworkLabel}</dt>
                    <dd className="edu__fact-value text-body-s">
                      {degree.coursework.join(" · ")}
                    </dd>
                  </div>
                )}
              </dl>

              {degree.highlights !== undefined && (
                <ul className="bullet-list edu__highlights">
                  {degree.highlights.map((highlight, highlightIndex) => (
                    <Bullet key={highlightIndex}>
                      <RichText value={highlight} />
                    </Bullet>
                  ))}
                </ul>
              )}

              {degree.tags !== undefined && (
                <ul className="tag-list edu__tags">
                  {degree.tags.map((tag, tagIndex) => (
                    <Tag key={tagIndex}>
                      <RichText value={tag} />
                    </Tag>
                  ))}
                </ul>
              )}
            </Panel>
          </Reveal>
        ))}
      </ul>

      <h3 className="text-h4 certs__heading">{ui.programsHeading}</h3>
      <ul className="certs">
        {programs.map((program, index) => (
          <Reveal key={program.id} as="li" index={index}>
            <Panel className="cert prog">
              <p className="cert__name text-h4">{program.name}</p>
              <p className="cert__issuer mono">{program.org}</p>
              <p className="cert__year mono">
                {formatRange(program.start, program.end)}
              </p>
              <p className="prog__blurb text-body-s">
                <RichText value={program.blurb} />
              </p>
              <ul className="tag-list prog__tags">
                {program.tags.map((tag, tagIndex) => (
                  <Tag key={tagIndex}>
                    <RichText value={tag} />
                  </Tag>
                ))}
              </ul>
              {program.href !== undefined && (
                <a
                  className="cert__verify mono"
                  href={program.href}
                  {...targetProps(program.href)}
                >
                  {ui.visit}
                </a>
              )}
            </Panel>
          </Reveal>
        ))}
      </ul>

      <h3 className="text-h4 certs__heading">{ui.certsHeading}</h3>
      <ul className="certs">
        {certifications.map((cert, index) => (
          <Reveal key={cert.name} as="li" index={index}>
            <Panel className="cert">
              <p className="cert__name text-h4">{cert.name}</p>
              <p className="cert__issuer mono">{cert.issuer}</p>
              {cert.year !== undefined && (
                <p className="cert__year mono">
                  <RichText value={cert.year} />
                </p>
              )}
              {cert.verifyUrl !== undefined && (
                <a
                  className="cert__verify mono"
                  href={cert.verifyUrl}
                  {...targetProps(cert.verifyUrl)}
                >
                  {cert.verifyLabel ?? ui.verifyFallback}
                </a>
              )}
            </Panel>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}
