import { sections, volunteer } from "@/content";
import { formatRange } from "@/lib/dates";
import { Bullet } from "../Bullet";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";

export function Volunteer() {
  return (
    <SectionShell id="volunteer" meta={sections.volunteer}>
      <div className="volunteer-grid">
        {volunteer.map((entry, index) => (
          <Reveal key={entry.id} index={index}>
            <Panel as="article" className="vol">
              <h3 className="text-h4 vol__org">{entry.org}</h3>
              <p className="vol__role mono">
                <RichText value={entry.role} />
              </p>
              <p className="vol__when mono">
                {formatRange(entry.start, entry.end)} · {entry.location}
              </p>
              <ul className="bullet-list vol__bullets">
                {entry.bullets.map((bullet, bulletIndex) => (
                  <Bullet key={bulletIndex}>
                    <RichText value={bullet} />
                  </Bullet>
                ))}
              </ul>
            </Panel>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
