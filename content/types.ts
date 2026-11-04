/**
 * Content model for the site. All copy lives in typed objects under content/,
 * never hardcoded in JSX (see CLAUDE.md — "Content is data").
 *
 * A string that may still contain an unfilled gap is modelled as `Rich`:
 * either a finished string, or a list of segments where a `{ todo }` segment
 * is an unfilled placeholder.
 */

/**
 * A run of text within a Rich value:
 * - a plain string is finished body copy;
 * - `{ strong }` is emphasised (rendered `<strong>`, ink on muted);
 * - `{ accent }` is the band accent (rendered `<em>`, coloured by context CSS —
 *   blue in quotes and project names, flare in the contact shout);
 * - `{ todo }` is an unfilled placeholder, rendered in flare.
 */
export type Segment =
  | string
  | { readonly strong: string }
  | { readonly accent: string }
  | { readonly todo: string };

/** A finished string, or a list of segments (finished text interleaved with gaps). */
export type Rich = string | readonly Segment[];

/** Marks a placeholder segment. Sugar for `{ todo: text }`. */
export function todo(text: string): { readonly todo: string } {
  return { todo: text };
}

/** Emphasised run. Sugar for `{ strong: text }`. */
export function strong(text: string): { readonly strong: string } {
  return { strong: text };
}

/** Accent run, coloured by context. Sugar for `{ accent: text }`. */
export function accent(text: string): { readonly accent: string } {
  return { accent: text };
}

export interface Mark {
  initials: string;
}

/** One titled period at an organisation. Used when a role had successive titles. */
export interface Stint {
  title: Rich;
  /** "2024-01" */
  start: string;
  /** null means present */
  end: string | null;
  bullets: Rich[];
}

export interface Role {
  id: string;
  org: string;
  mark: Mark;
  title: Rich;
  /** "2026-04". null means present. */
  start: string | null;
  end: string | null;
  /** Overrides the computed date label when the dates themselves are gaps. */
  whenLabel?: Rich;
  location: string;
  bullets: Rich[];
  tags: Rich[];
  /** Brandon's own venture. Renders an "own venture" marker. */
  own?: boolean;
  /**
   * Successive titles at one organisation. When present, the card renders one
   * titled group per stint and ignores `title` and `bullets` for the body;
   * `start` and `end` still supply the card's overall date range.
   */
  stints?: Stint[];
}

export interface Project {
  id: string;
  name: Rich;
  /** Optional segment rendered in the accent colour, e.g. "bird" in "Mockingbird". */
  nameAccent?: string;
  mark: Mark;
  role: Rich;
  start: string;
  end: string | null;
  kind: Rich;
  blurb: Rich;
  tags: Rich[];
  href?: string;
}

export interface Education {
  org: string;
  mark: Mark;
  award: Rich;
  /** Omitted when only the completion date is known. */
  start?: string;
  end: string;
  /** True while the award is still in progress; `end` is then the expected completion. */
  expected?: boolean;
  location?: string;
  concentrations: string[];
  cwa?: Rich;
  coursework?: string[];
  highlights?: Rich[];
  tags?: Rich[];
}

export interface Volunteer {
  id: string;
  org: string;
  role: Rich;
  location: string;
  start: string;
  end: string | null;
  bullets: Rich[];
}

/** One cell in the proof row. */
export interface ProofStat {
  id: string;
  value: string;
  label: Rich;
}

/** A short course, accelerator or program sat alongside the degree. */
export interface Program {
  id: string;
  name: string;
  org: string;
  mark: Mark;
  /** "2026-07" */
  start: string;
  /** null means ongoing. Equal to start for a single-month program. */
  end: string | null;
  blurb: Rich;
  tags: Rich[];
  href?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  mark: Mark;
  year?: Rich;
  /** Credly or equivalent. Renders a verify link when present. */
  verifyUrl?: string;
  /** Verify link label; falls back to "Verify". */
  verifyLabel?: string;
  /** When the verify link is still an unfilled gap. */
  verifyTodo?: boolean;
}

export interface SkillGroup {
  label: string;
  items: Rich[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  availability: Rich;
  tagline: string;
  lede: Rich;
  about: Rich[];
  signoff: string;
  /** Path under /public. When unset, the About portrait shows a placeholder. */
  photo?: string;
  photoAlt: string;
  email: string;
  github: string;
  linkedin: string;
  x: string;
}
