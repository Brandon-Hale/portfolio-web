import { profile } from "./profile";
import { roles } from "./roles";
import { projects } from "./projects";
import { education, certifications } from "./education";
import { skills } from "./skills";
import { marquee } from "./marquee";
import { life, lifeQuote } from "./life";
import { nav, hud, hero, sections, contact, aboutMedia, ui, seo } from "./site";

export * from "./types";
export { profile } from "./profile";
export { roles } from "./roles";
export { projects } from "./projects";
export { education, certifications } from "./education";
export { skills } from "./skills";
export { marquee } from "./marquee";
export { life, lifeQuote } from "./life";
export { nav, hud, hero, sections, contact, aboutMedia, ui, seo } from "./site";
export type { NavItem, SectionMeta, ContactLink, ContactLinkKey } from "./site";

/** Every piece of site copy, for the build-time placeholder check. */
export const siteContent = {
  profile,
  roles,
  projects,
  education,
  certifications,
  skills,
  marquee,
  life,
  lifeQuote,
  nav,
  hud,
  hero,
  sections,
  contact,
  aboutMedia,
  ui,
  seo,
} as const;
