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
  title: "Brandon Hale | Software Engineer, Perth",
  description:
    "Brandon Hale is a software engineer in Perth, Western Australia. Associate Software Engineer at RAC and technical co-founder of Mockingbird.",
  jobTitle: "Software Engineer",
  /** X handle, for the Twitter card byline. */
  handle: "@Brandon__Hale",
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
  headlineLines: ["Brandon", "Hale"],
  primaryCta: "Contact me ↓",
  secondaryCta: "See the work ↓",
  specHeading: "Engineer spec",
  spec: [
    { key: "Based", value: "Perth, WA" },
    { key: "Role", value: "Engineer · Technical Co-founder" },
    { key: "Focus", value: "Full-stack · Cloud · AI" },
    { key: "Stack", value: "C# · React · Azure · AI" },
  ],
};

export const ui = {
  visit: "Visit →",
  certsHeading: "Certifications",
  programsHeading: "Programs",
  verifyFallback: "Verify",
  ownVenture: "Own venture",
  contactCta: "Contact me",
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

export type ContactLinkKey = "email" | "github" | "linkedin" | "x";

/** Keys that render with a mark beside the label. */
export type ProfileLinkKey = Exclude<ContactLinkKey, "email">;

export interface ContactLink {
  key: ContactLinkKey;
  label: string;
}

export interface ProfileLink {
  key: ProfileLinkKey;
  label: string;
}

export const contact: {
  headlineLines: string[];
  lede: Rich;
  /** Primary action. Opens the mail client. */
  action: ContactLink;
  /** Profile links, each rendered with its mark. */
  links: ProfileLink[];
  colophon: string[];
} = {
  headlineLines: ["Let's build", "something."],
  lede: "Whether you are hiring, building something, or just want to compare notes on AI and testing, I would like to hear about it. Email reaches me fastest.",
  action: { key: "email", label: "Contact me" },
  links: [
    { key: "github", label: "GitHub" },
    { key: "linkedin", label: "LinkedIn" },
    { key: "x", label: "Twitter" },
  ],
  colophon: ["Perth, Western Australia"],
};
