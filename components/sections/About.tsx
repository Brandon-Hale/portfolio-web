import { profile, sections } from "@/content";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";

export function About() {
  return (
    <SectionShell id="about" meta={sections.about}>
      <Reveal>
        <div className="about">
          {profile.about.map((paragraph, index) => (
            <p key={index} className="text-lead about__para">
              <RichText value={paragraph} />
            </p>
          ))}
          <p className="about__signoff mono">{profile.signoff}</p>
        </div>
      </Reveal>
    </SectionShell>
  );
}
