import { sections, skills } from "@/content";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";

export function Skills() {
  return (
    <SectionShell id="skills" meta={sections.skills}>
      <div className="skill-grid">
        {skills.map((group, index) => (
          <Reveal key={group.label} index={index} className="skill-cell">
            <h3 className="skill-cell__label mono">{group.label}</h3>
            <ul className="skill-cell__items">
              {group.items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-body-s">
                  <RichText value={item} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
