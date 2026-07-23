import { contact, profile, sections, type ContactLinkKey } from "@/content";
import { targetProps } from "@/lib/links";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";

/** Keyed by ContactLinkKey so a new link key fails at compile time, not silently at runtime. */
const HREFS: Record<ContactLinkKey, string> = {
  email: `mailto:${profile.email}`,
  github: profile.github,
  linkedin: profile.linkedin,
  x: profile.x,
};

export function Contact() {
  return (
    <SectionShell id="contact" meta={sections.contact}>
      <div className="contact">
        <p className="text-h1 contact__shout">
          {contact.headlineLines.map((line) => (
            <span key={line} className="contact__line">
              {line}
            </span>
          ))}
        </p>
        <p className="text-lead contact__lede">
          <RichText value={contact.lede} />
        </p>
        <div className="contact__actions">
          <Button variant="primary" href={HREFS[contact.action.key]}>
            {contact.action.label}
          </Button>
        </div>
        <ul className="contact__links">
          {contact.links.map((link) => (
            <li key={link.key}>
              <a
                className="contact__link mono"
                href={HREFS[link.key]}
                {...targetProps(HREFS[link.key])}
              >
                <Icon name={link.key} className="contact__icon" />
                <span className="contact__label">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="contact__colophon mono">{contact.colophon.join(" · ")}</p>
      </div>
    </SectionShell>
  );
}
