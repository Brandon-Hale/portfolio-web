import Image from "next/image";
import { Band } from "@/components/Band";
import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { SectionHead } from "@/components/SectionHead";
import { aboutMedia, profile, sections } from "@/content";

export function About() {
  const [quote, ...paragraphs] = profile.about;

  return (
    <Band variant="ice" hud="dark" id="about" labelledby="about-heading">
      <SectionHead id="about" meta={sections.about} />

      <Reveal className="about">
        <div>
          <p className="quote">
            <RichText value={quote} />
          </p>
          {paragraphs.map((paragraph, i) => (
            <p key={i}>
              <RichText value={paragraph} />
            </p>
          ))}
          <p className="sign">{profile.signoff}</p>
        </div>

        <div className="portrait">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={profile.photoAlt}
              width={300}
              height={375}
            />
          ) : (
            <span className="mono todo">{aboutMedia.portraitPlaceholder}</span>
          )}
        </div>
      </Reveal>
    </Band>
  );
}
