"use client";

import { contact, profile, sections, type ContactLinkKey } from "@/content";
import { Button } from "../Button";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";

/** Keyed by ContactLinkKey so a new link key fails at compile time, not silently at runtime. */
const HREFS: Record<ContactLinkKey, string> = {
  email: `mailto:${profile.email}`,
  github: profile.github,
  linkedin: profile.linkedin,
};

/** Client because the CV action calls window.print(). */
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
        <ul className="contact__links">
          {contact.links.map((link) => (
            <li key={link.key}>
              <a className="contact__link mono" href={HREFS[link.key]}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="contact__actions">
          <Button variant="primary" onClick={() => window.print()}>
            {contact.cvLabel}
          </Button>
        </div>
        <p className="contact__colophon mono">{contact.colophon.join(" · ")}</p>
      </div>
    </SectionShell>
  );
}
