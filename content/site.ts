import { accent, type Rich } from "./types";

export interface NavItem {
  id: string;
  label: string;
}

/** Header navigation. Ids match the section landmark ids. */
export const nav: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "life", label: "Off the clock" },
  { id: "contact", label: "Contact" },
];

export const seo = {
  url: "https://brandonhale.dev",
  title: "Brandon Hale — Software Engineer, Perth",
  description:
    "Brandon Hale is a software engineer in Perth, Western Australia. Associate Software Engineer at RAC and co-founder and CTO of Mockingbird.",
  /** Structured-data fields for the Person JSON-LD. */
  jobTitle: "Software Engineer",
  worksFor: ["RAC", "Mockingbird"],
  alumniOf: "Curtin University",
  address: { locality: "Perth", region: "WA", country: "AU" },
};

export const hud = {
  cvLabel: "CV ↓",
};

export const hero = {
  scrollCue: "Scroll",
};

export const aboutMedia = {
  /** Shown in the portrait frame until profile.photo is supplied. */
  portraitPlaceholder: "Drop a photo here",
};

export const ui = {
  visit: "Visit →",
  certsHeading: "Certifications",
  verifyFallback: "Verify",
};

export interface SectionMeta {
  eyebrow: string;
  heading?: string;
  note?: string;
}

export const sections: Record<string, SectionMeta> = {
  about: { eyebrow: "Hello", heading: "About" },
  experience: { eyebrow: "Where I have worked", heading: "Experience", note: "4 roles" },
  projects: { eyebrow: "Things I have made", heading: "Projects", note: "Selected" },
  skills: { eyebrow: "What I reach for", heading: "Skills" },
  education: { eyebrow: "Where I learned it", heading: "Education" },
  life: { eyebrow: "The rest of it", heading: "Off the clock" },
  contact: { eyebrow: "Get in touch" },
};

export type ContactLinkKey = "email" | "github" | "linkedin";

export interface ContactLink {
  key: ContactLinkKey;
  label: string;
}

export const contact: {
  /** Rendered as stacked lines separated by <br>. */
  headlineLines: Rich[];
  lede: Rich;
  /** Hrefs resolve from profile via the key. */
  links: ContactLink[];
  cvLabel: string;
  colophon: string[];
} = {
  headlineLines: ["Let's", "build", [accent("something.")]],
  lede: "Happy to talk about engineering roles, testing, or whatever you are trying to get shipped. Email is fastest.",
  links: [
    { key: "email", label: "Email" },
    { key: "github", label: "GitHub" },
    { key: "linkedin", label: "LinkedIn" },
  ],
  cvLabel: "Download CV",
  colophon: ["Perth, Western Australia", "Archivo & IBM Plex", "Motion by motion.dev"],
};
