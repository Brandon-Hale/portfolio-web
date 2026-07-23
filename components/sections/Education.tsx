import { Band } from "@/components/Band";
import { Mark } from "@/components/Mark";
import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { SectionHead } from "@/components/SectionHead";
import { Tags } from "@/components/Tags";
import { certifications, education, sections, ui } from "@/content";
import type { Certification } from "@/content/types";

function Verify({ cert }: { cert: Certification }) {
  const label = cert.verifyLabel ?? ui.verifyFallback;
  if (!cert.verifyUrl) {
    return <span className="mono cert__verify">{label}</span>;
  }
  const className = cert.verifyTodo ? "mono cert__verify todo" : "mono cert__verify";
  return (
    <a className={className} href={cert.verifyUrl} target="_blank" rel="noopener">
      {label}
    </a>
  );
}

export function Education() {
  return (
    <Band variant="ice" hud="dark" id="education" labelledby="education-heading">
      <SectionHead id="education" meta={sections.education} />

      <Reveal className="edu">
        <div>
          <div className="edu__head">
            <Mark mark={education.mark} />
            <div>
              <h3 className="big edu__org">{education.org}</h3>
              <p className="edu__role">
                <RichText value={education.award} />
              </p>
            </div>
          </div>
          <ul>
            {education.highlights.map((highlight, i) => (
              <li key={i}>
                <RichText value={highlight} />
              </li>
            ))}
          </ul>
          <Tags tags={education.tags} />
        </div>

        <div>
          <p className="certs__title">{ui.certsHeading}</p>
          <ul className="certs">
            {certifications.map((cert) => (
              <li className="cert" key={cert.name}>
                <Mark mark={cert.mark} small />
                <div className="cert__body">
                  <b>{cert.name}</b>
                  <span className="mono">
                    {cert.issuer}
                    {cert.year ? <RichText value={cert.year} /> : null}
                  </span>
                </div>
                <Verify cert={cert} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Band>
  );
}
