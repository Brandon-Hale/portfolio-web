import type { Rich } from "./types";

export interface NavItem {
  id: string;
  label: string;
}

/** Header navigation. Ids match the section landmark ids. */
export const nav: NavItem[] = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const seo = {
  url: "https://brandonhaledev.com",
  title: "Brandon Hale — Software Engineer, Perth",
  description:
    "Brandon Hale is a software engineer in Perth, Western Australia. Associate Software Engineer at RAC and technical co-founder of Mockingbird.",
  jobTitle: "Software Engineer",
  worksFor: ["RAC", "Mockingbird"],
  alumniOf: "Curtin University",
  address: { locality: "Perth", region: "WA", country: "AU" },
};

export const heroCopy: {
  eyebrow: string;
  /** Rendered as stacked lines. The last line sits on the cyan slab. */
  headlineLines: string[];
  primaryCta: string;
  secondaryCta: string;
  specHeading: string;
  spec: { key: string; value: string }[];
} = {
  eyebrow: "Software engineer · Perth",
  headlineLines: ["I build software", "and", "prove it works."],
  primaryCta: "Download CV ↓",
  secondaryCta: "See the work ↓",
  specHeading: "Engineer spec",
  spec: [
    { key: "Based", value: "Perth, WA" },
    { key: "Role", value: "Associate Software Engineer" },
    { key: "Focus", value: "Full-stack · Cloud · AI" },
    { key: "Stack", value: "C# · React · TypeScript · Azure" },
  ],
};

export const ui = {
  visit: "Visit →",
  certsHeading: "Certifications",
  verifyFallback: "Verify",
  ownVenture: "Own venture",
  cvLabel: "CV ↓",
  courseworkLabel: "Coursework",
  concentrationsLabel: "Concentrations",
  cwaLabel: "CWA",
  skipToContent: "Skip to content",
};

export interface SectionMeta {
  eyebrow: string;
  heading: string;
  note?: string;
}

export const sections: Record<string, SectionMeta> = {
  proof: { eyebrow: "Proof, not adjectives", heading: "By the numbers" },
  experience: { eyebrow: "Where I have worked", heading: "Experience" },
  projects: { eyebrow: "Things I have made", heading: "Projects" },
  skills: { eyebrow: "What I reach for", heading: "Skills" },
  education: { eyebrow: "Where I learned it", heading: "Education" },
  volunteer: { eyebrow: "Outside the job", heading: "Volunteering" },
  about: { eyebrow: "Hello", heading: "About" },
  contact: { eyebrow: "Get in touch", heading: "Contact" },
};

export type ContactLinkKey = "email" | "github" | "linkedin";

export interface ContactLink {
  key: ContactLinkKey;
  label: string;
}

export const contact: {
  headlineLines: string[];
  lede: Rich;
  links: ContactLink[];
  cvLabel: string;
  colophon: string[];
} = {
  headlineLines: ["Let's build", "something."],
  lede: "Happy to talk about engineering roles, testing, or whatever you are trying to get shipped. Email is fastest.",
  links: [
    { key: "email", label: "Email" },
    { key: "github", label: "GitHub" },
    { key: "linkedin", label: "LinkedIn" },
  ],
  cvLabel: "Download CV ↓",
  colophon: ["Perth, Western Australia", "Inter & JetBrains Mono"],
};
