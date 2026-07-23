# Neo-Brutalist CV Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the site's entire design layer with a neo-brutalist system modelled on karolbinkow.ski, repointed from a consulting pitch to a hiring-oriented CV, and reseed all content from Brandon's July 2026 resume.

**Architecture:** The content layer (`content/`) survives and is extended; the design layer is demolished and rebuilt. Design tokens live in `app/globals.css` as CSS custom properties; Tailwind handles layout and spacing only. Nine composable primitives (`Panel`, `Eyebrow`, `Button`, `SpecTable`, `Tag`, `Bullet`, `Marquee`, `RichText`, `Reveal`) are assembled by ten section components. Server components by default; `"use client"` only for Motion and `window.print()`.

**Tech Stack:** Next.js 15 (App Router, `output: "export"`), React 19, TypeScript strict, Tailwind 3.4, Motion 12, Vitest 3 (new), Inter + JetBrains Mono via `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-07-23-neo-brutalist-cv-redesign-design.md`

## Global Constraints

- **No copy string in any `.tsx` outside `content/`.** All copy comes from typed objects in `content/`.
- **TypeScript strict. No `any`.**
- **Server components by default.** `"use client"` only where Motion or `window.print()` requires it.
- **Tailwind for layout and spacing only.** Colour, type and the shadow system are CSS custom properties in `app/globals.css`.
- **Australian English** in all copy ("optimised", "organisation", "recognised").
- **The hard offset shadow never gets a blur radius** and is never a colour other than ink.
- **Cyan `#00b8d4` is never a text colour on paper.** It fails WCAG AA at small sizes. Use it as a background behind ink type, or for large/decorative elements only.
- **No component below the token layer hardcodes a colour.** Use `var(--color-*)` and `currentColor`.
- **Brandon's mobile number appears nowhere** — not on screen, not in print, not in metadata.
- **Progressive enhancement:** content renders fully with JS disabled. Elements stage hidden only after Motion loads.
- **`prefers-reduced-motion: reduce` is respected everywhere.**
- Every task ends green on: `npm run typecheck`, `npm run lint`, `npm run build`.

---

## File Structure

**Content layer (extended, not replaced)**

| File | Responsibility |
|---|---|
| `content/types.ts` | Content model. Fix `hasTodo`; add `Stint`, `Volunteer`, `ProofStat`; extend `Education`, `Role`, `Project`. |
| `content/profile.ts` | Identity, lede, about, contact. Reseeded. |
| `content/roles.ts` | Five experience entries. Reseeded. |
| `content/projects.ts` | Two projects. Reseeded. |
| `content/education.ts` | Curtin + two certifications. Reseeded. |
| `content/skills.ts` | Four skill groups. Reseeded. |
| `content/marquee.ts` | Ticker items. Reseeded. |
| `content/proof.ts` | **New.** Four stat cells. |
| `content/volunteer.ts` | **New.** Two volunteer entries. |
| `content/site.ts` | Nav, section headings, SEO, UI strings. Reseeded. |
| `content/index.ts` | Barrel + `siteContent` for the build guard. |
| `content/types.test.ts` | **New.** Tests for `hasTodo` / `collectTodos`. |
| `content/life.ts` | **Orphaned. Leave in place, remove from barrel.** |

**Library**

| File | Responsibility |
|---|---|
| `lib/dates.ts` | **New.** `formatMonth`, `formatRange`. Pure. |
| `lib/dates.test.ts` | **New.** |
| `lib/motion.ts` | **Deleted.** |

**Primitives (`components/`)**

| File | Responsibility | Client |
|---|---|---|
| `Panel.tsx` | Bordered, hard-shadowed box. Optional `lift`. | no |
| `Eyebrow.tsx` | Mono label with cyan bordered square. | no |
| `Button.tsx` | `primary` / `secondary`. Renders `<a>` or `<button>`. | no |
| `SpecTable.tsx` | Mono key/value rows under a cyan header bar. | no |
| `Tag.tsx` | Bordered mono chip. | no |
| `Bullet.tsx` | List item with cyan square marker. | no |
| `SectionShell.tsx` | `<section>` + `aria-labelledby` + eyebrow + heading. | no |
| `RichText.tsx` | Renders `Rich` values incl. todo markers. **Restyled.** | no |
| `Reveal.tsx` | `whileInView` fade + lift. **Rewritten.** | yes |
| `Marquee.tsx` | Ticker track, 42s linear loop, pauses on hover. **New.** | yes |
| `Band.tsx`, `Hud.tsx`, `SectionHead.tsx`, `Tags.tsx`, `Mark.tsx` | **Deleted.** | |

**Sections (`components/sections/`)** — all eight existing files deleted, replaced by:
`Nav.tsx` (client), `Hero.tsx`, `Ticker.tsx`, `Proof.tsx`, `Experience.tsx`, `Projects.tsx`, `Skills.tsx`, `Education.tsx`, `Volunteer.tsx`, `About.tsx`, `Contact.tsx`.

**App**

| File | Responsibility |
|---|---|
| `app/globals.css` | **Rewritten.** Tokens, base, type utilities, print. |
| `app/layout.tsx` | Fonts swapped to Inter + JetBrains Mono. |
| `app/page.tsx` | Composes sections in fixed order. |
| `app/opengraph-image.tsx` | Regenerated in the new system. |
| `app/_fonts/Archivo-Black.woff` | **Deleted.** |
| `reference/index.html` | **Deleted.** |
| `CLAUDE.md` | **Rewritten.** |

---

## Task 1: Content model — fix `hasTodo`, add types, add date formatting

Sets up Vitest and does the only genuinely test-driven work in the plan. `hasTodo` currently returns `true` for any non-string segment, so a value containing only `strong()` or `accent()` runs falsely reports an unfilled gap.

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Modify: `content/types.ts:165-168` (the `hasTodo` bug) and append new interfaces
- Create: `content/types.test.ts`
- Create: `lib/dates.ts`
- Create: `lib/dates.test.ts`

**Interfaces:**
- Consumes: nothing.
- Produces:
  - `hasTodo(value: Rich): boolean` — true only when a `{ todo }` segment is present.
  - `interface Stint { title: Rich; start: string; end: string | null; bullets: Rich[] }`
  - `interface Volunteer { id: string; org: string; role: Rich; location: string; start: string; end: string | null; bullets: Rich[] }`
  - `interface ProofStat { value: string; label: Rich }`
  - `Education` gains `start: string; end: string; concentrations: string[]; cwa: Rich; coursework: string[]`
  - `Role` gains `stints?: Stint[]`
  - `Project` gains `role: Rich; start: string; end: string | null`
  - `formatMonth(value: string): string` — `"2026-04"` → `"Apr 2026"`
  - `formatRange(start: string, end: string | null): string` — `("2026-04", null)` → `"Apr 2026 — Present"`

- [ ] **Step 1: Install Vitest**

```bash
npm install -D vitest@^3.0.0
```

- [ ] **Step 2: Add the test script**

In `package.json`, add to `"scripts"` immediately after `"typecheck"`:

```json
    "test": "vitest run",
    "test:watch": "vitest"
```

- [ ] **Step 3: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
  },
});
```

- [ ] **Step 4: Write the failing tests for `hasTodo`**

Create `content/types.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { accent, collectTodos, hasTodo, strong, todo } from "./types";

describe("hasTodo", () => {
  it("is false for a finished string", () => {
    expect(hasTodo("Associate Software Engineer")).toBe(false);
  });

  it("is false for segments containing only strong runs", () => {
    expect(hasTodo(["Engineer at ", strong("RAC"), "."])).toBe(false);
  });

  it("is false for segments containing only accent runs", () => {
    expect(hasTodo(["It ", accent("demoed well"), "."])).toBe(false);
  });

  it("is true when a todo segment is present", () => {
    expect(hasTodo(["Started ", todo("[start date]")])).toBe(true);
  });

  it("is true when a todo segment is mixed with strong runs", () => {
    expect(hasTodo([strong("RAC"), " · ", todo("[dates]")])).toBe(true);
  });

  it("is false for an empty segment list", () => {
    expect(hasTodo([])).toBe(false);
  });
});

describe("collectTodos", () => {
  it("finds nothing in fully finished content", () => {
    expect(collectTodos({ title: "Engineer", tags: ["React"] })).toEqual([]);
  });

  it("reports the path and text of each gap", () => {
    const found = collectTodos({ role: { title: [todo("[job title]")] } }, "content");
    expect(found).toEqual(["content.role.title[0]: [job title]"]);
  });

  it("does not treat strong or accent runs as gaps", () => {
    expect(collectTodos({ lede: [strong("RAC"), accent("bird")] })).toEqual([]);
  });
});
```

- [ ] **Step 5: Run the tests to verify `hasTodo` fails**

Run: `npm test`
Expected: the two `hasTodo` "only strong runs" / "only accent runs" cases FAIL with `expected true to be false`. All `collectTodos` cases pass.

- [ ] **Step 6: Fix `hasTodo`**

In `content/types.ts`, replace the function at the end of the file:

```ts
/** True when a Rich value contains any unfilled gap. */
export function hasTodo(value: Rich): boolean {
  if (typeof value === "string") return false;
  return value.some(
    (seg) => typeof seg === "object" && seg !== null && "todo" in seg,
  );
}
```

- [ ] **Step 7: Run the tests to verify they pass**

Run: `npm test`
Expected: PASS, 9 tests.

- [ ] **Step 8: Extend the content interfaces**

In `content/types.ts`, replace the `Role`, `Project` and `Education` interfaces and append the new ones:

```ts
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
  start: string;
  end: string;
  location: string;
  concentrations: string[];
  cwa: Rich;
  coursework: string[];
  highlights: Rich[];
  tags: Rich[];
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
```

Leave `Mark`, `SkillGroup`, `Certification`, `LifeStat`, `LifeCard`, `Profile`, `collectTodos` and the `Segment` / `Rich` / `todo` / `strong` / `accent` exports untouched.

- [ ] **Step 9: Write the failing tests for date formatting**

Create `lib/dates.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { formatMonth, formatRange } from "./dates";

describe("formatMonth", () => {
  it("formats a month to abbreviated month and year", () => {
    expect(formatMonth("2026-04")).toBe("Apr 2026");
  });

  it("formats January correctly", () => {
    expect(formatMonth("2024-01")).toBe("Jan 2024");
  });

  it("formats December correctly", () => {
    expect(formatMonth("2023-12")).toBe("Dec 2023");
  });

  it("returns a bare year unchanged", () => {
    expect(formatMonth("2026")).toBe("2026");
  });
});

describe("formatRange", () => {
  it("joins start and end with an em dash", () => {
    expect(formatRange("2024-07", "2026-04")).toBe("Jul 2024 — Apr 2026");
  });

  it("renders a null end as Present", () => {
    expect(formatRange("2026-04", null)).toBe("Apr 2026 — Present");
  });

  it("collapses a single month to one label", () => {
    expect(formatRange("2024-02", "2024-02")).toBe("Feb 2024");
  });
});
```

- [ ] **Step 10: Run the tests to verify they fail**

Run: `npm test`
Expected: FAIL — `Failed to resolve import "./dates"`.

- [ ] **Step 11: Implement `lib/dates.ts`**

```ts
/**
 * Date labels for CV entries. Dates are stored as "YYYY-MM" (or a bare "YYYY"
 * where only the year is known) so they sort naturally; they are formatted for
 * display here rather than in the content files.
 */

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/** "2026-04" → "Apr 2026". A bare year is returned unchanged. */
export function formatMonth(value: string): string {
  const [year, month] = value.split("-");
  if (month === undefined) return year;
  const name = MONTHS[Number(month) - 1];
  return name === undefined ? year : `${name} ${year}`;
}

/** "Jul 2024 — Apr 2026", or "Apr 2026 — Present" when end is null. */
export function formatRange(start: string, end: string | null): string {
  const from = formatMonth(start);
  if (end === null) return `${from} — Present`;
  const to = formatMonth(end);
  return from === to ? from : `${from} — ${to}`;
}
```

- [ ] **Step 12: Run the tests to verify they pass**

Run: `npm test`
Expected: PASS, 16 tests.

- [ ] **Step 13: Verify typecheck**

Run: `npm run typecheck`
Expected: clean exit. The content data files do not yet satisfy the widened interfaces — that is Task 2. If `tsc` reports errors *only* in `content/roles.ts`, `content/projects.ts` and `content/education.ts`, that is expected; proceed.

- [ ] **Step 14: Commit**

```bash
git add package.json package-lock.json vitest.config.ts content/types.ts content/types.test.ts lib/dates.ts lib/dates.test.ts
git commit -m "Fix hasTodo, extend content model, add date formatting

hasTodo returned true for any non-string segment, so values containing
only strong() or accent() runs falsely reported as unfilled gaps.

Adds Stint, Volunteer and ProofStat; widens Education, Role and Project
for the resume content. Adds Vitest for the pure content logic.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 2: Reseed all content from the resume

Every data file is rewritten from Brandon's July 2026 resume. After this task the build guard should report only the About paragraph as an outstanding gap.

**Files:**
- Modify: `content/profile.ts`, `content/roles.ts`, `content/projects.ts`, `content/education.ts`, `content/skills.ts`, `content/marquee.ts`, `content/site.ts`, `content/index.ts`
- Create: `content/proof.ts`, `content/volunteer.ts`

**Interfaces:**
- Consumes: all types from Task 1.
- Produces: `profile`, `roles`, `projects`, `education`, `certifications`, `skills`, `marquee`, `proof`, `volunteer`, `nav`, `sections`, `contact`, `ui`, `seo`, `siteContent` — all from `@/content`.

- [ ] **Step 1: Rewrite `content/profile.ts`**

```ts
import { strong, todo, type Profile } from "./types";

export const profile: Profile = {
  name: "Brandon Hale",
  role: "Software engineer",
  location: "Perth, Western Australia",
  availability: "",
  tagline: "I build software and prove it works.",
  lede: [
    "Associate Software Engineer at ",
    strong("RAC"),
    ", building myRAC — the app West Australians open when their car will not start. Technical co-founder of ",
    strong("Mockingbird"),
    ", an AI platform that turns plain-English instructions into persona-driven end-to-end tests.",
  ],
  about: [
    [
      todo(
        "[Two or three sentences on what got you into this, in your own voice. What you were doing before Curtin, what made you pick software, what you are still curious about. Not the resume summary — that is positioning copy and reads like a cover letter. This is the paragraph people remember.]",
      ),
    ],
  ],
  signoff: "— Brandon",
  photoAlt: "Brandon Hale",
  email: "b_hale@outlook.com.au",
  github: "https://github.com/Brandon-Hale",
  linkedin: "https://www.linkedin.com/in/brandon-hale-",
};
```

- [ ] **Step 2: Rewrite `content/roles.ts`**

```ts
import type { Role } from "./types";

export const roles: Role[] = [
  {
    id: "mockingbird",
    org: "Mockingbird",
    mark: { initials: "MB" },
    title: "Technical Co-Founder",
    start: "2026-03",
    end: null,
    location: "Perth, WA",
    own: true,
    bullets: [
      "Built an AI-powered end-to-end web testing platform that autonomously navigates websites from natural language goals, replacing brittle scripted test automation.",
      "Engineered persona-based test agents that authenticate using securely handled credentials, enabling realistic testing of logged-in user flows across web applications.",
      "Developed AI-driven quality analysis that evaluates usability, accessibility, performance and user experience, generating prioritised recommendations for development teams.",
      "Took Mockingbird from concept to live MVP at mockingbirdai.com.au, iterating product direction based on real user feedback.",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Playwright",
      "Browser automation",
      "Claude API",
    ],
  },
  {
    id: "rac",
    org: "RAC",
    mark: { initials: "RAC" },
    title: "Associate Software Engineer · Digital Experience",
    start: "2026-04",
    end: null,
    location: "Perth, WA",
    bullets: [
      "Build and maintain full-stack features for myRAC within the Digital Experience team, using C# .NET, React, TypeScript and GraphQL, integrated with a headless CMS for content-driven digital experiences.",
      "Collaborate on Azure cloud infrastructure and Infrastructure as Code with Terraform, supporting automated CI/CD pipelines and reliable, repeatable production deployments.",
      "Drive API design, code review and testing practices across the team to improve delivery quality and reduce maintenance overhead.",
      "Contribute to myRAC development supporting over 1.3 million members, ensuring changes are delivered reliably at production scale.",
    ],
    tags: ["C#", ".NET", "React", "TypeScript", "GraphQL", "Azure", "Terraform"],
  },
  {
    id: "aim",
    org: "Australian Institute of Management",
    mark: { initials: "AIM" },
    title: "Full Stack Software Engineer",
    start: "2024-07",
    end: "2026-04",
    location: "Perth, WA",
    bullets: [
      "Leveraged Azure AI Search and Azure OpenAI to implement retrieval-augmented generation for intelligent document processing, enabling personalised customer feedback and actionable advice.",
      "Architected and delivered 5+ mission-critical enterprise applications with secure RESTful APIs serving 10,000+ daily requests, achieving 99.9% uptime and a 40% reduction in system latency.",
      "Built automated CI/CD pipelines using Azure DevOps, reducing deployment time by 80% and preventing recurring production errors.",
      "Optimised database performance through SQL Server indexing and schema redesign, improving query speed by 45% and reducing report generation from minutes to seconds.",
    ],
    tags: [
      "C#",
      "ASP.NET Core",
      "Azure OpenAI",
      "Azure AI Search",
      "Azure DevOps",
      "SQL Server",
      "RAG",
    ],
  },
  {
    id: "thales",
    org: "Thales",
    mark: { initials: "TH" },
    title: "Student Software Engineer",
    start: "2024-02",
    end: "2024-11",
    location: "Perth, WA",
    bullets: [
      "Developed an AI-driven drone tracking system with machine learning algorithms to predict real-time locations from visual data.",
      "Delivered production-ready modules in Java and Python across the full software development lifecycle within an Agile engineering environment.",
      "Collaborated with senior engineers on complex algorithm design and system integration challenges.",
    ],
    tags: ["Java", "Python", "Machine learning", "Computer vision", "Agile"],
  },
  {
    id: "intellect-systems",
    org: "Intellect Systems",
    mark: { initials: "IS" },
    title: "Software Engineer Undergraduate",
    start: "2023-11",
    end: "2024-07",
    location: "Perth, WA",
    bullets: [],
    stints: [
      {
        title: "Software Engineer Undergraduate",
        start: "2024-01",
        end: "2024-07",
        bullets: [
          "Facilitated technical workshops across 5+ departments, implementing automation solutions that reduced manual workflows by 30%.",
          "Developed business intelligence tools using Power BI and .NET, enhancing data-driven decision-making capabilities.",
          "Delivered proof-of-concept solutions adopted company-wide, bridging technical design with business priorities.",
        ],
      },
      {
        title: "Software Engineer Intern",
        start: "2023-11",
        end: "2024-01",
        bullets: [
          "Automated critical business processes, developing email dispatch systems that reduced human error by 70% and saved 10+ hours weekly.",
          "Built an internal task tracking system from concept to deployment, achieving company-wide adoption.",
        ],
      },
    ],
    tags: [".NET", "Power BI", "Automation", "Business intelligence"],
  },
];
```

- [ ] **Step 3: Create `content/proof.ts`**

```ts
import type { ProofStat } from "./types";

/**
 * The proof row. Every figure here must be defensible in an interview — these
 * are drawn from the resume, not estimated.
 */
export const proof: ProofStat[] = [
  { id: "members", value: "1.3M+", label: "myRAC members served" },
  { id: "uptime", value: "99.9%", label: "uptime across 5+ enterprise apps" },
  { id: "deploys", value: "80%", label: "faster deployments via CI/CD" },
  { id: "queries", value: "45%", label: "faster queries after schema redesign" },
];
```

- [ ] **Step 4: Create `content/volunteer.ts`**

```ts
import type { Volunteer } from "./types";

export const volunteer: Volunteer[] = [
  {
    id: "comssa",
    org: "Computer Science Students Association",
    role: "Committee Member",
    location: "Perth, WA",
    start: "2024-01",
    end: "2024-07",
    bullets: [
      "Spearheaded technical initiatives for community platform development, improving member engagement.",
      "Collaborated with event management teams to run technical events and educational workshops.",
    ],
  },
  {
    id: "basketball",
    org: "Under 12s Basketball",
    role: "Head Coach",
    location: "Perth, WA",
    start: "2020-04",
    end: "2022-10",
    bullets: [
      "Designed and delivered structured training programs for youth athletes, emphasising skill development, teamwork and leadership.",
      "Mentored 25+ athletes, instilling discipline, sportsmanship and a strong team culture.",
    ],
  },
];
```

- [ ] **Step 5: Rewrite `content/projects.ts`**

```ts
import { accent, type Project } from "./types";

export const projects: Project[] = [
  {
    id: "modern-dev-portfolio",
    name: "Modern Dev Portfolio",
    mark: { initials: "MD" },
    role: "Creator · open-source template",
    start: "2026-03",
    end: "2026-04",
    kind: "Open source",
    blurb:
      "An open-source, production-ready portfolio template with smooth scroll, interactive card effects and a filterable projects page. Designed for developers to fork and go, fully configurable through a single project config file.",
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "ai-survey-insights",
    name: ["AI Survey ", accent("Insights")],
    mark: { initials: "AI" },
    role: "Australian Institute of Management WA",
    start: "2024-02",
    end: "2024-07",
    kind: "Enterprise platform",
    blurb:
      "An adaptive survey platform generating personalised learning recommendations using Azure OpenAI and organisational knowledge search. Retrieval-augmented generation workflows dynamically refine user responses to produce tailored reports for participants.",
    tags: [
      "C#",
      "ASP.NET Core",
      "Azure OpenAI",
      "Azure AI Search",
      "SQL Server",
      "TypeScript",
    ],
  },
];
```

- [ ] **Step 6: Rewrite `content/education.ts`**

```ts
import type { Certification, Education } from "./types";

export const education: Education = {
  org: "Curtin University",
  mark: { initials: "CU" },
  award: "Bachelor of Computing, Software Engineering",
  start: "2022-02",
  end: "2025-11",
  location: "Perth, WA",
  concentrations: [
    "Distributed Systems",
    "Cloud Computing",
    "Artificial Intelligence",
  ],
  cwa: "78%",
  coursework: [
    "Cloud Computing",
    "Data Structures & Algorithms",
    "Distributed Computing",
    "Design & Analysis of Algorithms",
    "Object-Oriented Programming",
    "Software Architecture & Extensible Design",
    "Statistics",
    "Database Systems",
    "Mobile Application Development",
    "Software Testing",
  ],
  highlights: [
    "Committee member of the Computer Science Students Association (ComSSA).",
  ],
  tags: ["Distributed systems", "Cloud computing", "Artificial intelligence"],
};

export const certifications: Certification[] = [
  {
    name: "AWS Certified: Cloud Practitioner",
    issuer: "Amazon Web Services",
    mark: { initials: "AWS" },
    year: "Nov 2025",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    mark: { initials: "AZ" },
    year: "Oct 2025",
  },
];
```

Note: `verifyUrl` is omitted on both, so no verify link renders. If Brandon supplies Credly URLs later, adding `verifyUrl` and `verifyLabel` is enough.

- [ ] **Step 7: Rewrite `content/skills.ts`**

```ts
import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    label: "Languages & frameworks",
    items: [
      "C#",
      ".NET",
      "React",
      "TypeScript / JavaScript",
      "Python",
      "SQL",
      "Next.js",
      "GraphQL",
      "Java",
      "EF Core",
    ],
  },
  {
    label: "Cloud & development tools",
    items: [
      "Azure",
      "AWS",
      "Infrastructure as Code",
      "Git",
      "Azure DevOps",
      "CI/CD pipelines",
      "Docker",
      "SQL Server",
    ],
  },
  {
    label: "AI & automation",
    items: [
      "Generative AI",
      "Agentic AI workflows",
      "Browser automation",
      "Playwright",
      "Retrieval-augmented generation",
    ],
  },
  {
    label: "Development practices",
    items: [
      "RESTful APIs",
      "API design",
      "Code review",
      "Database optimisation",
      "Agile / Scrum",
      "Test-driven development",
    ],
  },
];
```

- [ ] **Step 8: Rewrite `content/marquee.ts`**

```ts
/** Decorative ticker beneath the hero. aria-hidden; the skills section carries the real content. */
export const marquee: string[] = [
  "TypeScript",
  "C# / .NET",
  "React",
  "Next.js",
  "GraphQL",
  "Python",
  "Playwright",
  "Azure",
  "AWS",
  "Terraform",
  "SQL Server",
  "Docker",
];
```

- [ ] **Step 9: Rewrite `content/site.ts`**

```ts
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
  url: "https://brandonhale.dev",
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
```

- [ ] **Step 10: Rewrite `content/index.ts`**

```ts
import { profile } from "./profile";
import { roles } from "./roles";
import { projects } from "./projects";
import { education, certifications } from "./education";
import { skills } from "./skills";
import { marquee } from "./marquee";
import { proof } from "./proof";
import { volunteer } from "./volunteer";
import { nav, heroCopy, sections, contact, ui, seo } from "./site";

export * from "./types";
export { profile } from "./profile";
export { roles } from "./roles";
export { projects } from "./projects";
export { education, certifications } from "./education";
export { skills } from "./skills";
export { marquee } from "./marquee";
export { proof } from "./proof";
export { volunteer } from "./volunteer";
export { nav, heroCopy, sections, contact, ui, seo } from "./site";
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
  proof,
  volunteer,
  nav,
  heroCopy,
  sections,
  contact,
  ui,
  seo,
} as const;
```

`content/life.ts` is intentionally no longer exported. Leave the file on disk.

- [ ] **Step 11: Update the contact placeholder guard**

In `scripts/check-content.ts`, replace the `PLACEHOLDER_CONTACTS` array:

```ts
const PLACEHOLDER_CONTACTS: { label: string; value: string; hint: string }[] = [
  { label: "profile.email", value: profile.email, hint: "you@example.com" },
  { label: "profile.github", value: profile.github, hint: "https://github.com/" },
  { label: "profile.linkedin", value: profile.linkedin, hint: "https://www.linkedin.com/" },
];
```

No change is needed — the real values no longer match the hints, so the guard passes. Verify this in the next step rather than editing.

- [ ] **Step 12: Run the content check**

Run: `npm run check:content`
Expected: exit 1, reporting exactly one gap — `content.profile.about[0][0]` (the About paragraph). No contact placeholders reported.

- [ ] **Step 13: Verify types and tests**

Run: `npm run typecheck && npm test`
Expected: `tsc` clean except for errors in `components/sections/*` and `app/page.tsx`, which still reference the removed `life` / `hud` / `hero` exports. Those files are deleted in Task 3. Tests PASS.

- [ ] **Step 14: Commit**

```bash
git add content/ scripts/check-content.ts
git commit -m "Reseed all content from July 2026 resume

Five experience entries with Mockingbird leading, two projects, full
Curtin record, two certifications, four proof stats and two volunteer
entries. Contact details are now real; the mobile number is deliberately
excluded. Only the About paragraph remains an unfilled gap.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 3: Demolish the old design layer, install tokens and fonts

After this task the site builds and renders a bare, unstyled-but-tokenised page. This is a deliberate trough — it keeps every later task building green.

**Files:**
- Delete: `reference/index.html`, `lib/motion.ts`, `app/_fonts/Archivo-Black.woff`, `components/Band.tsx`, `components/Hud.tsx`, `components/SectionHead.tsx`, `components/Tags.tsx`, `components/Mark.tsx`, all of `components/sections/`
- Rewrite: `app/globals.css`
- Modify: `app/layout.tsx`, `app/page.tsx`, `tailwind.config.ts`

**Interfaces:**
- Consumes: `content/` from Task 2.
- Produces: the CSS custom properties listed below, plus the utility classes `.eyebrow`, `.text-display`, `.text-h1`, `.text-h2`, `.text-h3`, `.text-h4`, `.text-lead`, `.text-body`, `.text-body-s`, `.text-caption`, `.text-metric`, `.mono`, `.shell`, `.section`, `.slab`, `.skip-link`. Font variables `--font-sans` and `--font-mono`.

- [ ] **Step 1: Delete the old design layer**

```bash
git rm -r reference lib/motion.ts app/_fonts components/sections
git rm components/Band.tsx components/Hud.tsx components/SectionHead.tsx components/Tags.tsx components/Mark.tsx
```

`components/RichText.tsx` and `components/Reveal.tsx` are kept — both are rewritten in Task 5.

- [ ] **Step 2: Rewrite `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/**
 * Design tokens for the neo-brutalist system. Values are ported from the
 * approved reference direction (see docs/superpowers/specs/2026-07-23-...).
 *
 * The hard offset shadow is the signature of the system: it never gets a blur
 * radius and is never a colour other than ink.
 *
 * Cyan fails WCAG AA for small text on white, so it is only ever a background
 * behind ink type, or a large decorative element. It is never a text colour.
 */
:root {
  --color-ink: #0a0a0a;
  --color-ink-2: #383838;
  --color-ink-3: #565656;
  --color-paper: #fff;
  --color-paper-2: #f3f3ee;
  --color-cyan: #00b8d4;
  --color-cyan-pale: #d7f5fb;
  --color-cyan-press: #00a0b8;

  --border-w: 2px;
  --shadow: 4px 4px 0 0 var(--color-ink);
  --shadow-lg: 6px 6px 0 0 var(--color-ink);
  --shadow-press: 2px 2px 0 0 var(--color-ink);

  --gutter: clamp(20px, 5vw, 56px);
  --container-max: 1200px;
  --nav-h: 68px;
  --measure: 68ch;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;
  --space-10: 8rem;

  --dur-fast: 90ms;
  --dur-base: 150ms;
  --dur-reveal: 380ms;
  --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
  --stagger: 70ms;

  color-scheme: light;
  accent-color: var(--color-cyan);
}

@layer base {
  html {
    scroll-behavior: smooth;
    scroll-padding-top: calc(var(--nav-h) + var(--space-5));
  }

  body {
    background: var(--color-paper);
    color: var(--color-ink);
    font-family: var(--font-sans), ui-sans-serif, system-ui, sans-serif;
    font-size: 1.0625rem;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    font-size: inherit;
    font-weight: inherit;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  :focus-visible {
    outline: 3px solid var(--color-cyan);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
}

@layer components {
  .shell {
    max-width: var(--container-max);
    margin-inline: auto;
    padding-inline: var(--gutter);
  }

  .section {
    padding-block: var(--space-9);
  }

  .section + .section {
    border-top: var(--border-w) solid var(--color-ink);
  }

  .mono {
    font-family: var(--font-mono), ui-monospace, "SFMono-Regular", monospace;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5ch;
    font-family: var(--font-mono), ui-monospace, monospace;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-ink);
  }

  .eyebrow::before {
    content: "";
    flex: none;
    width: 0.7em;
    height: 0.7em;
    background: var(--color-cyan);
    border: 1.5px solid var(--color-ink);
  }

  .text-display {
    font-size: clamp(2.75rem, 7vw, 5.5rem);
    font-weight: 800;
    line-height: 0.98;
    letter-spacing: -0.02em;
    text-transform: uppercase;
  }

  .text-h1 {
    font-size: clamp(2.25rem, 5vw, 3.75rem);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.02em;
    text-transform: uppercase;
  }

  .text-h2 {
    font-size: clamp(1.75rem, 3.4vw, 2.6rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.015em;
    text-transform: uppercase;
  }

  .text-h3 {
    font-size: clamp(1.375rem, 2.4vw, 1.85rem);
    font-weight: 800;
    line-height: 1.1;
    text-transform: uppercase;
  }

  .text-h4 {
    font-size: clamp(1.125rem, 1.8vw, 1.3rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: 0.01em;
    text-transform: uppercase;
  }

  .text-lead {
    font-size: clamp(1.125rem, 1.6vw, 1.3rem);
    line-height: 1.5;
    color: var(--color-ink-2);
  }

  .text-body { font-size: 1.0625rem; line-height: 1.6; }
  .text-body-s { font-size: 0.9375rem; line-height: 1.5; }

  .text-caption {
    font-size: 0.8125rem;
    font-weight: 500;
    line-height: 1.4;
    color: var(--color-ink-2);
  }

  .text-metric {
    font-weight: 800;
    line-height: 0.92;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }

  /* The cyan slab behind the final hero line. Ink type on cyan ground. */
  .slab {
    display: inline-block;
    background: var(--color-cyan);
    color: var(--color-ink);
    padding-inline: 0.15em;
  }

  .skip-link {
    position: absolute;
    left: -9999px;
    top: 0;
    z-index: 100;
    background: var(--color-cyan);
    color: var(--color-ink);
    border: var(--border-w) solid var(--color-ink);
    padding: var(--space-3) var(--space-4);
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .skip-link:focus {
    left: var(--gutter);
    top: var(--space-3);
  }
}
```

The print stylesheet is added in Task 11.

- [ ] **Step 3: Swap the fonts in `app/layout.tsx`**

Replace lines 1–26 with:

```tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile, seo } from "@/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});
```

And replace the `<html>` opening tag (line 76–79) with:

```tsx
    <html lang="en-AU" className={`${inter.variable} ${jetbrainsMono.variable}`}>
```

Leave `metadata`, `personJsonLd` and the `<noscript>` block unchanged.

- [ ] **Step 4: Reduce `app/page.tsx` to a stub**

```tsx
export default function Page() {
  return <main id="main" />;
}
```

- [ ] **Step 5: Update the Tailwind config comment**

In `tailwind.config.ts`, replace the doc comment above `const config`:

```ts
/**
 * Tailwind handles layout and spacing only. The design tokens — colour, type
 * scale, the border and hard-shadow system — live in app/globals.css as CSS
 * custom properties, so that components can compose them with currentColor
 * and so the print stylesheet can override them wholesale.
 */
```

- [ ] **Step 6: Verify the build**

Run: `npm run typecheck && npm run lint && ALLOW_PLACEHOLDER_CONTENT=true npm run build`
Expected: all clean. The build emits a near-empty page.

- [ ] **Step 7: Verify in the browser**

Run: `npm run dev`, open `http://localhost:3000`.
Expected: a blank white page, no console errors, no 404s for fonts. Confirm in devtools that `getComputedStyle(document.documentElement).getPropertyValue('--color-cyan')` returns ` #00b8d4`.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "Demolish old design layer, install neo-brutalist tokens

Removes the band system, sticky-poster sections, the Archivo font and the
reference prototype. Installs the token layer, Inter and JetBrains Mono.
The page is deliberately bare until the sections land.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 4: Structural primitives

**Files:**
- Create: `components/Panel.tsx`, `components/Eyebrow.tsx`, `components/Button.tsx`, `components/Tag.tsx`, `components/Bullet.tsx`, `components/SectionShell.tsx`

**Interfaces:**
- Consumes: utility classes from Task 3; `sections` and `SectionMeta` from `@/content`.
- Produces:
  - `<Panel lift?: boolean; as?: "div" | "article" | "li"; className?: string>`
  - `<Eyebrow>{children}</Eyebrow>`
  - `<Button href?: string; onClick?: () => void; variant?: "primary" | "secondary">`
  - `<Tag>{children}</Tag>`
  - `<Bullet>{children}</Bullet>` — renders an `<li>`; must be inside a `<ul>`
  - `<SectionShell id: string; meta: SectionMeta; children>` — renders `<section id aria-labelledby>` with eyebrow + `h2`

- [ ] **Step 1: Create `components/Panel.tsx`**

```tsx
import type { ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  /** Raises the panel and deepens the shadow on hover. Use for linked cards. */
  lift?: boolean;
  as?: "div" | "article" | "li";
  className?: string;
}

/**
 * The bordered, hard-shadowed box. Every card on the site is one of these.
 * The shadow is a hard offset with no blur — see globals.css.
 */
export function Panel({
  children,
  lift = false,
  as: Tag = "div",
  className = "",
}: PanelProps) {
  return (
    <Tag
      className={`panel${lift ? " panel--lift" : ""} ${className}`.trim()}
      data-panel=""
    >
      {children}
    </Tag>
  );
}
```

- [ ] **Step 2: Add the panel styles to `app/globals.css`**

Append inside the existing `@layer components` block:

```css
  .panel {
    background: var(--color-paper);
    border: var(--border-w) solid var(--color-ink);
    box-shadow: var(--shadow);
  }

  .panel--lift {
    transition:
      transform var(--dur-fast) var(--ease-out),
      box-shadow var(--dur-fast) var(--ease-out);
  }

  .panel--lift:hover,
  .panel--lift:focus-within {
    transform: translate(-4px, -4px);
    box-shadow: var(--shadow-lg);
  }

  @media (prefers-reduced-motion: reduce) {
    .panel--lift:hover,
    .panel--lift:focus-within {
      transform: none;
      box-shadow: var(--shadow-lg);
    }
  }
```

- [ ] **Step 3: Create `components/Eyebrow.tsx`**

```tsx
import type { ReactNode } from "react";

/** Mono label preceded by the cyan bordered square. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}
```

- [ ] **Step 4: Create `components/Button.tsx`**

```tsx
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  /** Renders an anchor when present, a button otherwise. */
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

/**
 * Hard-shadowed action. Primary is a cyan fill with ink type; secondary is a
 * paper fill. Both press into the shadow on :active.
 */
export function Button({
  children,
  href,
  onClick,
  variant = "secondary",
  className = "",
}: ButtonProps) {
  const classes = `btn btn--${variant} ${className}`.trim();
  if (href !== undefined) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} type="button" onClick={onClick}>
      {children}
    </button>
  );
}
```

- [ ] **Step 5: Add the button styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .btn {
    display: inline-block;
    font-family: var(--font-sans), sans-serif;
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    padding: 0.7rem 1.1rem;
    border: var(--border-w) solid var(--color-ink);
    box-shadow: var(--shadow);
    cursor: pointer;
    transition:
      transform var(--dur-fast) var(--ease-out),
      box-shadow var(--dur-fast) var(--ease-out),
      background-color var(--dur-fast) var(--ease-out);
  }

  .btn--primary { background: var(--color-cyan); color: var(--color-ink); }
  .btn--secondary { background: var(--color-paper); color: var(--color-ink); }

  .btn:hover,
  .btn:focus-visible {
    transform: translate(-2px, -2px);
    box-shadow: var(--shadow-lg);
  }

  .btn--primary:hover { background: var(--color-cyan-press); }

  .btn:active {
    transform: translate(2px, 2px);
    box-shadow: var(--shadow-press);
  }

  @media (prefers-reduced-motion: reduce) {
    .btn:hover, .btn:focus-visible, .btn:active { transform: none; }
  }
```

- [ ] **Step 6: Create `components/Tag.tsx`**

```tsx
import type { ReactNode } from "react";

/** Bordered mono chip, used for technology lists. */
export function Tag({ children }: { children: ReactNode }) {
  return <li className="tag mono">{children}</li>;
}
```

- [ ] **Step 7: Create `components/Bullet.tsx`**

```tsx
import type { ReactNode } from "react";

/** List item with the cyan square marker. Must be rendered inside a <ul>. */
export function Bullet({ children }: { children: ReactNode }) {
  return <li className="bullet">{children}</li>;
}
```

- [ ] **Step 8: Add tag and bullet styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .tag {
    font-size: 0.6875rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    border: 1.5px solid var(--color-ink);
    padding: 0.2rem 0.45rem;
  }

  .bullet-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .bullet {
    display: flex;
    gap: var(--space-3);
    color: var(--color-ink-2);
    line-height: 1.5;
  }

  .bullet::before {
    content: "";
    flex: none;
    width: 8px;
    height: 8px;
    margin-top: 0.55em;
    background: var(--color-cyan);
    border: 1px solid var(--color-ink);
  }
```

- [ ] **Step 9: Create `components/SectionShell.tsx`**

```tsx
import type { ReactNode } from "react";
import type { SectionMeta } from "@/content";
import { Eyebrow } from "./Eyebrow";

interface SectionShellProps {
  id: string;
  meta: SectionMeta;
  children: ReactNode;
}

/**
 * Every section landmark. Carries the eyebrow, the h2 and the aria-labelledby
 * wiring so individual sections do not each reimplement it.
 */
export function SectionShell({ id, meta, children }: SectionShellProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="shell">
        <Eyebrow>{meta.eyebrow}</Eyebrow>
        <h2 id={headingId} className="text-h2 mt-4">
          {meta.heading}
        </h2>
        {meta.note !== undefined && (
          <p className="text-caption mono mt-2">{meta.note}</p>
        )}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
```

- [ ] **Step 10: Verify**

Run: `npm run typecheck && npm run lint`
Expected: clean. Nothing renders these yet.

- [ ] **Step 11: Commit**

```bash
git add components/ app/globals.css
git commit -m "Add structural primitives: Panel, Button, Tag, Bullet, SectionShell

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 5: Content and motion primitives

**Files:**
- Create: `components/SpecTable.tsx`, `components/Marquee.tsx`
- Rewrite: `components/RichText.tsx`, `components/Reveal.tsx`

**Interfaces:**
- Consumes: `Rich` and `Segment` from `@/content`; `motion` and `useReducedMotion` from `motion/react`.
- Produces:
  - `<SpecTable heading: string; rows: { key: string; value: string }[] />`
  - `<Marquee items: string[] />`
  - `<RichText value: Rich />`
  - `<Reveal delay?: number; as?: "div" | "li"; className?: string>`

- [ ] **Step 1: Rewrite `components/RichText.tsx`**

```tsx
import type { Rich, Segment } from "@/content";

function renderSegment(segment: Segment, index: number) {
  if (typeof segment === "string") return segment;
  if ("strong" in segment) {
    return (
      <strong key={index} className="rich-strong">
        {segment.strong}
      </strong>
    );
  }
  if ("accent" in segment) {
    return (
      <em key={index} className="rich-accent">
        {segment.accent}
      </em>
    );
  }
  return (
    <mark key={index} className="rich-todo" data-todo="">
      {segment.todo}
    </mark>
  );
}

/** Renders a Rich value. Unfilled todo gaps render as a visible marker. */
export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return <>{value}</>;
  return <>{value.map(renderSegment)}</>;
}
```

- [ ] **Step 2: Add rich-text styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .rich-strong {
    font-weight: 600;
    color: var(--color-ink);
  }

  /* Cyan never carries small text, so accent runs are underlined in cyan
     rather than coloured with it. */
  .rich-accent {
    font-style: normal;
    text-decoration: underline;
    text-decoration-color: var(--color-cyan);
    text-decoration-thickness: 3px;
    text-underline-offset: 3px;
  }

  .rich-todo {
    background: var(--color-cyan-pale);
    border-bottom: 2px solid var(--color-cyan);
    color: var(--color-ink);
    padding-inline: 0.2em;
  }
```

- [ ] **Step 3: Create `components/SpecTable.tsx`**

```tsx
interface SpecRow {
  key: string;
  value: string;
}

interface SpecTableProps {
  heading: string;
  rows: SpecRow[];
}

/** Mono key/value rows under a cyan header bar. The hero's engineer spec. */
export function SpecTable({ heading, rows }: SpecTableProps) {
  return (
    <div className="panel spec">
      <p className="spec__heading mono">{heading}</p>
      <dl className="spec__rows">
        {rows.map((row) => (
          <div key={row.key} className="spec__row">
            <dt className="spec__key mono">{row.key}</dt>
            <dd className="spec__value mono">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
```

- [ ] **Step 4: Add spec-table styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .spec__heading {
    background: var(--color-cyan);
    border-bottom: var(--border-w) solid var(--color-ink);
    padding: var(--space-2) var(--space-3);
    margin: 0;
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-ink);
  }

  .spec__rows { margin: 0; }

  .spec__row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--space-4);
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--color-paper-2);
  }

  .spec__row:last-child { border-bottom: 0; }

  .spec__key {
    font-size: 0.6875rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-ink-3);
    flex: none;
  }

  .spec__value {
    font-size: 0.75rem;
    margin: 0;
    text-align: right;
  }
```

- [ ] **Step 5: Create `components/Marquee.tsx`**

```tsx
"use client";

import { useReducedMotion } from "motion/react";

/**
 * Decorative ticker on the ink ground. aria-hidden — the skills section carries
 * the real content. Under reduced motion the track does not animate.
 */
export function Marquee({ items }: { items: string[] }) {
  const reduced = useReducedMotion();
  const track = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee__track${reduced ? " marquee__track--static" : ""}`}>
        {track.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee__item mono">
            {item}
            <span className="marquee__dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Add marquee styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .marquee {
    background: var(--color-ink);
    color: var(--color-paper);
    border-block: var(--border-w) solid var(--color-ink);
    overflow: hidden;
    padding-block: var(--space-3);
  }

  .marquee__track {
    display: flex;
    width: max-content;
    animation: marquee 42s linear infinite;
  }

  .marquee:hover .marquee__track { animation-play-state: paused; }

  .marquee__track--static { animation: none; }

  .marquee__item {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    font-size: 0.8125rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .marquee__dot {
    color: var(--color-cyan);
    font-size: 0.5rem;
    margin-inline: var(--space-6);
  }

  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  @media (prefers-reduced-motion: reduce) {
    .marquee__track { animation: none; }
  }
```

- [ ] **Step 7: Rewrite `components/Reveal.tsx`**

```tsx
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  /** Index within a staggered group. Multiplied by 70ms. */
  index?: number;
  as?: "div" | "li";
  className?: string;
}

/**
 * Fade and lift on enter, once. Under reduced motion — and before Motion has
 * loaded — the plain element renders at its final state, so a failed animation
 * library can never blank the page.
 */
export function Reveal({
  children,
  index = 0,
  as = "div",
  className = "",
}: RevealProps) {
  const reduced = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  if (reduced) {
    const Plain = as === "li" ? "li" : "div";
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Component
      className={className}
      data-animate=""
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.38,
        ease: [0.2, 0.7, 0.2, 1],
        delay: index * 0.07,
      }}
    >
      {children}
    </Component>
  );
}
```

- [ ] **Step 8: Verify**

Run: `npm run typecheck && npm run lint`
Expected: clean.

- [ ] **Step 9: Commit**

```bash
git add components/ app/globals.css
git commit -m "Add SpecTable and Marquee, rewrite RichText and Reveal

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 6: Nav, Hero and Ticker

First visible output. After this task the top of the page is real.

**Files:**
- Create: `components/sections/Nav.tsx`, `components/sections/Hero.tsx`, `components/sections/Ticker.tsx`
- Modify: `app/page.tsx`, `app/globals.css`

**Interfaces:**
- Consumes: `Button`, `SpecTable`, `Marquee`, `Eyebrow`, `RichText` from Tasks 4–5; `nav`, `heroCopy`, `marquee`, `profile`, `ui` from `@/content`.
- Produces: `<Nav />`, `<Hero />`, `<Ticker />`.

- [ ] **Step 1: Create `components/sections/Nav.tsx`**

```tsx
"use client";

import { nav, profile, ui } from "@/content";
import { Button } from "../Button";

/** Sticky header. Client because the CV action calls window.print(). */
export function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner shell">
        <a className="nav__name" href="#main">
          {profile.name}
        </a>
        <nav className="nav__links" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.id} className="nav__link mono" href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <Button variant="primary" onClick={() => window.print()}>
          {ui.cvLabel}
        </Button>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Create `components/sections/Hero.tsx`**

```tsx
import { heroCopy, profile } from "@/content";
import { Button } from "../Button";
import { Eyebrow } from "../Eyebrow";
import { RichText } from "../RichText";
import { SpecTable } from "../SpecTable";

/**
 * The final headline line sits on the cyan slab. The spec table sits to the
 * right on wide viewports and stacks beneath the copy under 900px.
 */
export function Hero() {
  const lines = heroCopy.headlineLines;
  const lastIndex = lines.length - 1;

  return (
    <section className="section hero" aria-labelledby="hero-heading">
      <div className="shell hero__inner">
        <div className="hero__copy">
          <Eyebrow>{heroCopy.eyebrow}</Eyebrow>
          <h1 id="hero-heading" className="text-display hero__headline">
            {lines.map((line, index) => (
              <span key={line} className="hero__line">
                {index === lastIndex ? <span className="slab">{line}</span> : line}
              </span>
            ))}
          </h1>
          <p className="text-lead hero__lede">
            <RichText value={profile.lede} />
          </p>
          <div className="hero__actions">
            <Button variant="primary" href="#contact">
              {heroCopy.primaryCta}
            </Button>
            <Button href="#experience">{heroCopy.secondaryCta}</Button>
          </div>
        </div>
        <SpecTable heading={heroCopy.specHeading} rows={heroCopy.spec} />
      </div>
    </section>
  );
}
```

Note: the primary CTA links to `#contact` rather than calling `window.print()`, so `Hero` can stay a server component. The printable CV is reachable from the nav and from the contact section, both of which are client components.

- [ ] **Step 3: Create `components/sections/Ticker.tsx`**

```tsx
import { marquee } from "@/content";
import { Marquee } from "../Marquee";

export function Ticker() {
  return <Marquee items={marquee} />;
}
```

- [ ] **Step 4: Add nav and hero styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .nav {
    position: sticky;
    top: 0;
    z-index: 50;
    background: var(--color-paper);
    border-bottom: var(--border-w) solid var(--color-ink);
  }

  .nav__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-5);
    min-height: var(--nav-h);
  }

  .nav__name {
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: -0.01em;
  }

  .nav__links {
    display: none;
    gap: var(--space-5);
  }

  @media (min-width: 900px) {
    .nav__links { display: flex; }
  }

  .nav__link {
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding-bottom: 2px;
    border-bottom: 2px solid transparent;
  }

  .nav__link:hover { border-bottom-color: var(--color-cyan); }

  .hero__inner {
    display: grid;
    gap: var(--space-8);
    align-items: start;
  }

  @media (min-width: 900px) {
    .hero__inner { grid-template-columns: 1fr 320px; gap: var(--space-9); }
  }

  .hero__headline { margin-top: var(--space-4); }
  .hero__line { display: block; }
  .hero__lede { margin-top: var(--space-6); max-width: var(--measure); }

  .hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    margin-top: var(--space-7);
  }
```

- [ ] **Step 5: Wire them into `app/page.tsx`**

```tsx
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Ticker } from "@/components/sections/Ticker";
import { ui } from "@/content";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
      </main>
    </>
  );
}
```

- [ ] **Step 6: Verify in the browser**

Run: `npm run dev`, open `http://localhost:3000`.

Check, at 1440px:
- Headline reads over three lines, "prove it works." on the cyan slab
- Spec card sits right of the copy with a cyan header bar and four rows
- Both buttons show a hard 4px offset shadow; hovering lifts them
- Ticker scrolls right-to-left, pauses on hover
- Tab order: skip link → name → five nav links → CV → hero buttons; every stop shows a 3px cyan outline

At 390px: spec card stacks below the copy, nav links hide, nothing overflows horizontally.

With `prefers-reduced-motion: reduce` (devtools → Rendering → Emulate CSS media feature): ticker is static, buttons do not translate.

- [ ] **Step 7: Verify build**

Run: `npm run typecheck && npm run lint && ALLOW_PLACEHOLDER_CONTENT=true npm run build`
Expected: clean.

- [ ] **Step 8: Commit**

```bash
git add components/sections app/page.tsx app/globals.css
git commit -m "Add Nav, Hero and Ticker

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 7: Proof and Experience

Experience is the most important section on the page and the most structurally complex, because of the two-stint Intellect Systems entry.

**Files:**
- Create: `components/sections/Proof.tsx`, `components/sections/Experience.tsx`
- Modify: `app/page.tsx`, `app/globals.css`

**Interfaces:**
- Consumes: `Panel`, `Tag`, `Bullet`, `Reveal`, `RichText`, `SectionShell`; `proof`, `roles`, `sections`, `ui` from `@/content`; `formatRange` from `@/lib/dates`.
- Produces: `<Proof />`, `<Experience />`.

- [ ] **Step 1: Create `components/sections/Proof.tsx`**

```tsx
import { proof, sections } from "@/content";
import { RichText } from "../RichText";
import { Reveal } from "../Reveal";
import { SectionShell } from "../SectionShell";

export function Proof() {
  return (
    <SectionShell id="proof" meta={sections.proof}>
      <ul className="proof-grid">
        {proof.map((stat, index) => (
          <Reveal key={stat.id} as="li" index={index} className="proof-cell">
            <p className="text-metric proof-cell__value">{stat.value}</p>
            <p className="proof-cell__label mono">
              <RichText value={stat.label} />
            </p>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}
```

- [ ] **Step 2: Create `components/sections/Experience.tsx`**

```tsx
import { roles, sections, ui } from "@/content";
import type { Role } from "@/content";
import { formatRange } from "@/lib/dates";
import { Bullet } from "../Bullet";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";
import { Tag } from "../Tag";

function RoleBody({ role }: { role: Role }) {
  if (role.stints !== undefined) {
    return (
      <div className="role__stints">
        {role.stints.map((stint, index) => (
          <div key={index} className="role__stint">
            <p className="text-h4 role__stint-title">
              <RichText value={stint.title} />
            </p>
            <p className="role__stint-when mono">
              {formatRange(stint.start, stint.end)}
            </p>
            <ul className="bullet-list role__bullets">
              {stint.bullets.map((bullet, bulletIndex) => (
                <Bullet key={bulletIndex}>
                  <RichText value={bullet} />
                </Bullet>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="bullet-list role__bullets">
      {role.bullets.map((bullet, index) => (
        <Bullet key={index}>
          <RichText value={bullet} />
        </Bullet>
      ))}
    </ul>
  );
}

/**
 * One Panel per role. Mockingbird leads and carries the own-venture marker.
 * Intellect Systems renders as one card with two titled stint groups.
 */
export function Experience() {
  return (
    <SectionShell id="experience" meta={sections.experience}>
      <div className="role-stack">
        {roles.map((role, index) => (
          <Reveal key={role.id} index={index}>
            <Panel as="article" className="role">
              <header className="role__head">
                <div>
                  <h3 className="text-h3 role__org">{role.org}</h3>
                  {role.stints === undefined && (
                    <p className="role__title mono">
                      <RichText value={role.title} />
                    </p>
                  )}
                </div>
                <div className="role__meta">
                  {role.own === true && (
                    <p className="role__own mono">{ui.ownVenture}</p>
                  )}
                  <p className="role__when mono">
                    {role.whenLabel !== undefined ? (
                      <RichText value={role.whenLabel} />
                    ) : role.start !== null ? (
                      formatRange(role.start, role.end)
                    ) : null}
                  </p>
                  <p className="role__location mono">{role.location}</p>
                </div>
              </header>

              <RoleBody role={role} />

              <ul className="tag-list role__tags">
                {role.tags.map((tag, tagIndex) => (
                  <Tag key={tagIndex}>
                    <RichText value={tag} />
                  </Tag>
                ))}
              </ul>
            </Panel>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
```

- [ ] **Step 3: Add proof and role styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .proof-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    list-style: none;
    padding: 0;
    margin: 0;
    border-top: var(--border-w) solid var(--color-ink);
    border-left: var(--border-w) solid var(--color-ink);
  }

  @media (min-width: 900px) {
    .proof-grid { grid-template-columns: repeat(4, 1fr); }
  }

  .proof-cell {
    padding: var(--space-5) var(--space-4);
    border-right: var(--border-w) solid var(--color-ink);
    border-bottom: var(--border-w) solid var(--color-ink);
  }

  .proof-cell__value { font-size: clamp(2rem, 4vw, 3rem); margin: 0; }

  .proof-cell__label {
    margin: var(--space-3) 0 0;
    font-size: 0.6875rem;
    line-height: 1.35;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-ink-3);
  }

  .role-stack {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
  }

  .role { padding: var(--space-5); }

  .role__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--space-4);
    padding-bottom: var(--space-4);
    margin-bottom: var(--space-4);
    border-bottom: var(--border-w) solid var(--color-ink);
  }

  .role__org { margin: 0; }

  .role__title {
    margin: var(--space-2) 0 0;
    font-size: 0.8125rem;
    color: var(--color-ink-3);
  }

  .role__meta { text-align: right; flex: none; }

  .role__own {
    display: inline-block;
    margin: 0 0 var(--space-2);
    padding: 0.15rem 0.4rem;
    background: var(--color-cyan);
    color: var(--color-ink);
    border: 1.5px solid var(--color-ink);
    font-size: 0.625rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .role__when { margin: 0; font-size: 0.75rem; }

  .role__location {
    margin: var(--space-1) 0 0;
    font-size: 0.75rem;
    color: var(--color-ink-3);
  }

  .role__stints {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .role__stint-title { margin: 0; }

  .role__stint-when {
    margin: var(--space-1) 0 var(--space-3);
    font-size: 0.75rem;
    color: var(--color-ink-3);
  }

  .role__tags { margin-top: var(--space-5); }
```

- [ ] **Step 4: Wire into `app/page.tsx`**

Add the imports and place `<Proof />` and `<Experience />` after `<Ticker />`:

```tsx
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Proof } from "@/components/sections/Proof";
import { Ticker } from "@/components/sections/Ticker";
import { ui } from "@/content";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Proof />
        <Experience />
      </main>
    </>
  );
}
```

- [ ] **Step 5: Verify in the browser**

Run: `npm run dev`.

Check:
- Four proof cells in one row at 1440px, two-by-two at 390px, with no doubled borders
- Five role cards in order: Mockingbird, RAC, AIM, Thales, Intellect Systems
- Mockingbird shows the cyan `OWN VENTURE` marker
- Intellect Systems shows two titled stint groups with their own date ranges and no top-level job title
- Dates read "Mar 2026 — Present", "Jul 2024 — Apr 2026", "Feb 2024 — Nov 2024"
- Cards fade and lift in on scroll, staggered, once only
- Every bullet has a cyan square marker

- [ ] **Step 6: Verify build**

Run: `npm run typecheck && npm run lint && ALLOW_PLACEHOLDER_CONTENT=true npm run build`
Expected: clean.

- [ ] **Step 7: Commit**

```bash
git add components/sections app/page.tsx app/globals.css
git commit -m "Add Proof and Experience sections

Intellect Systems renders as a single card with two titled stint groups
rather than two cards, since it is one employer with successive titles.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 8: Projects and Skills

**Files:**
- Create: `components/sections/Projects.tsx`, `components/sections/Skills.tsx`
- Modify: `app/page.tsx`, `app/globals.css`

**Interfaces:**
- Consumes: `Panel`, `Tag`, `Reveal`, `RichText`, `SectionShell`; `projects`, `skills`, `sections`, `ui` from `@/content`; `formatRange`.
- Produces: `<Projects />`, `<Skills />`.

- [ ] **Step 1: Create `components/sections/Projects.tsx`**

```tsx
import { projects, sections, ui } from "@/content";
import { formatRange } from "@/lib/dates";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";
import { Tag } from "../Tag";

export function Projects() {
  return (
    <SectionShell id="projects" meta={sections.projects}>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal key={project.id} index={index}>
            <Panel as="article" lift={project.href !== undefined} className="project">
              <header className="project__head">
                <h3 className="text-h3 project__name">
                  <RichText value={project.name} />
                </h3>
                <p className="project__role mono">
                  <RichText value={project.role} />
                </p>
                <p className="project__meta mono">
                  <RichText value={project.kind} />
                  {" · "}
                  {formatRange(project.start, project.end)}
                </p>
              </header>
              <p className="text-body-s project__blurb">
                <RichText value={project.blurb} />
              </p>
              <ul className="tag-list project__tags">
                {project.tags.map((tag, tagIndex) => (
                  <Tag key={tagIndex}>
                    <RichText value={tag} />
                  </Tag>
                ))}
              </ul>
              {project.href !== undefined && (
                <a className="project__link mono" href={project.href}>
                  {ui.visit}
                </a>
              )}
            </Panel>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
```

- [ ] **Step 2: Create `components/sections/Skills.tsx`**

```tsx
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
```

- [ ] **Step 3: Add project and skill styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .project-grid {
    display: grid;
    gap: var(--space-6);
  }

  @media (min-width: 900px) {
    .project-grid { grid-template-columns: repeat(2, 1fr); }
  }

  .project {
    padding: var(--space-5);
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .project__head {
    padding-bottom: var(--space-4);
    margin-bottom: var(--space-4);
    border-bottom: var(--border-w) solid var(--color-ink);
  }

  .project__name { margin: 0; }

  .project__role {
    margin: var(--space-2) 0 0;
    font-size: 0.75rem;
    color: var(--color-ink-3);
  }

  .project__meta {
    margin: var(--space-1) 0 0;
    font-size: 0.6875rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-ink-3);
  }

  .project__blurb { color: var(--color-ink-2); margin: 0; }
  .project__tags { margin-top: var(--space-4); }

  .project__link {
    margin-top: auto;
    padding-top: var(--space-4);
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-bottom: 2px solid var(--color-cyan);
    align-self: flex-start;
  }

  .skill-grid {
    display: grid;
    grid-template-columns: 1fr;
    border-top: var(--border-w) solid var(--color-ink);
    border-left: var(--border-w) solid var(--color-ink);
  }

  @media (min-width: 700px) {
    .skill-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (min-width: 1100px) {
    .skill-grid { grid-template-columns: repeat(4, 1fr); }
  }

  .skill-cell {
    padding: var(--space-5) var(--space-4);
    border-right: var(--border-w) solid var(--color-ink);
    border-bottom: var(--border-w) solid var(--color-ink);
  }

  .skill-cell__label {
    margin: 0 0 var(--space-4);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding-bottom: var(--space-2);
    border-bottom: 2px solid var(--color-cyan);
  }

  .skill-cell__items {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    color: var(--color-ink-2);
  }
```

- [ ] **Step 4: Wire into `app/page.tsx`**

Add `import { Projects } from "@/components/sections/Projects";` and `import { Skills } from "@/components/sections/Skills";`, then place `<Projects />` and `<Skills />` after `<Experience />`.

- [ ] **Step 5: Verify in the browser**

Run: `npm run dev`.

Check:
- Two project cards side by side at 1440px, stacked at 390px, equal height
- Neither project has a `href`, so no Visit link and no lift-on-hover — confirm this is the case
- "AI Survey **Insights**" shows the accent run as a cyan underline, not cyan text
- Four skill cells in one row at 1440px, two at 800px, one at 390px, single-weight borders throughout

- [ ] **Step 6: Verify build**

Run: `npm run typecheck && npm run lint && ALLOW_PLACEHOLDER_CONTENT=true npm run build`
Expected: clean.

- [ ] **Step 7: Commit**

```bash
git add components/sections app/page.tsx app/globals.css
git commit -m "Add Projects and Skills sections

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 9: Education, Volunteer, About and Contact

**Files:**
- Create: `components/sections/Education.tsx`, `components/sections/Volunteer.tsx`, `components/sections/About.tsx`, `components/sections/Contact.tsx`
- Modify: `app/page.tsx`, `app/globals.css`

**Interfaces:**
- Consumes: `Panel`, `Tag`, `Bullet`, `Reveal`, `RichText`, `SectionShell`, `Button`; `education`, `certifications`, `volunteer`, `profile`, `contact`, `sections`, `ui` from `@/content`; `formatRange`.
- Produces: `<Education />`, `<Volunteer />`, `<About />`, `<Contact />`.

- [ ] **Step 1: Create `components/sections/Education.tsx`**

```tsx
import { certifications, education, sections, ui } from "@/content";
import { formatRange } from "@/lib/dates";
import { Bullet } from "../Bullet";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";
import { Tag } from "../Tag";

export function Education() {
  return (
    <SectionShell id="education" meta={sections.education}>
      <Reveal>
        <Panel as="article" className="edu">
          <header className="edu__head">
            <div>
              <h3 className="text-h3 edu__org">{education.org}</h3>
              <p className="edu__award mono">
                <RichText value={education.award} />
              </p>
            </div>
            <div className="edu__meta">
              <p className="edu__when mono">
                {formatRange(education.start, education.end)}
              </p>
              <p className="edu__location mono">{education.location}</p>
            </div>
          </header>

          <dl className="edu__facts">
            <div className="edu__fact">
              <dt className="edu__fact-key mono">{ui.concentrationsLabel}</dt>
              <dd className="edu__fact-value text-body-s">
                {education.concentrations.join(" · ")}
              </dd>
            </div>
            <div className="edu__fact">
              <dt className="edu__fact-key mono">{ui.cwaLabel}</dt>
              <dd className="edu__fact-value text-body-s">
                <RichText value={education.cwa} />
              </dd>
            </div>
            <div className="edu__fact">
              <dt className="edu__fact-key mono">{ui.courseworkLabel}</dt>
              <dd className="edu__fact-value text-body-s">
                {education.coursework.join(" · ")}
              </dd>
            </div>
          </dl>

          <ul className="bullet-list edu__highlights">
            {education.highlights.map((highlight, index) => (
              <Bullet key={index}>
                <RichText value={highlight} />
              </Bullet>
            ))}
          </ul>

          <ul className="tag-list edu__tags">
            {education.tags.map((tag, index) => (
              <Tag key={index}>
                <RichText value={tag} />
              </Tag>
            ))}
          </ul>
        </Panel>
      </Reveal>

      <h3 className="text-h4 certs__heading">{ui.certsHeading}</h3>
      <ul className="certs">
        {certifications.map((cert, index) => (
          <Reveal key={cert.name} as="li" index={index}>
            <Panel className="cert">
              <p className="cert__name text-h4">{cert.name}</p>
              <p className="cert__issuer mono">{cert.issuer}</p>
              {cert.year !== undefined && (
                <p className="cert__year mono">
                  <RichText value={cert.year} />
                </p>
              )}
              {cert.verifyUrl !== undefined && (
                <a className="cert__verify mono" href={cert.verifyUrl}>
                  {cert.verifyLabel ?? ui.verifyFallback}
                </a>
              )}
            </Panel>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}
```

- [ ] **Step 2: Create `components/sections/Volunteer.tsx`**

```tsx
import { sections, volunteer } from "@/content";
import { formatRange } from "@/lib/dates";
import { Bullet } from "../Bullet";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";

export function Volunteer() {
  return (
    <SectionShell id="volunteer" meta={sections.volunteer}>
      <div className="volunteer-grid">
        {volunteer.map((entry, index) => (
          <Reveal key={entry.id} index={index}>
            <Panel as="article" className="vol">
              <h3 className="text-h4 vol__org">{entry.org}</h3>
              <p className="vol__role mono">
                <RichText value={entry.role} />
              </p>
              <p className="vol__when mono">
                {formatRange(entry.start, entry.end)} · {entry.location}
              </p>
              <ul className="bullet-list vol__bullets">
                {entry.bullets.map((bullet, bulletIndex) => (
                  <Bullet key={bulletIndex}>
                    <RichText value={bullet} />
                  </Bullet>
                ))}
              </ul>
            </Panel>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
```

- [ ] **Step 3: Create `components/sections/About.tsx`**

```tsx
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
```

- [ ] **Step 4: Create `components/sections/Contact.tsx`**

```tsx
"use client";

import { contact, profile, sections } from "@/content";
import { Button } from "../Button";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";

const HREFS: Record<string, string> = {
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
```

- [ ] **Step 5: Add the remaining styles to `app/globals.css`**

Append inside `@layer components`:

```css
  .edu { padding: var(--space-5); }

  .edu__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--space-4);
    padding-bottom: var(--space-4);
    margin-bottom: var(--space-4);
    border-bottom: var(--border-w) solid var(--color-ink);
  }

  .edu__org { margin: 0; }
  .edu__award { margin: var(--space-2) 0 0; font-size: 0.8125rem; color: var(--color-ink-3); }
  .edu__meta { text-align: right; flex: none; }
  .edu__when { margin: 0; font-size: 0.75rem; }
  .edu__location { margin: var(--space-1) 0 0; font-size: 0.75rem; color: var(--color-ink-3); }

  .edu__facts { margin: 0 0 var(--space-4); display: flex; flex-direction: column; gap: var(--space-3); }

  .edu__fact { display: grid; gap: var(--space-1); }

  @media (min-width: 700px) {
    .edu__fact { grid-template-columns: 140px 1fr; gap: var(--space-4); }
  }

  .edu__fact-key {
    font-size: 0.6875rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-ink-3);
  }

  .edu__fact-value { margin: 0; color: var(--color-ink-2); }
  .edu__tags { margin-top: var(--space-4); }

  .certs__heading { margin: var(--space-7) 0 var(--space-4); }

  .certs {
    display: grid;
    gap: var(--space-4);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  @media (min-width: 700px) {
    .certs { grid-template-columns: repeat(2, 1fr); }
  }

  .cert { padding: var(--space-4); }
  .cert__name { margin: 0; }
  .cert__issuer { margin: var(--space-2) 0 0; font-size: 0.75rem; color: var(--color-ink-3); }
  .cert__year { margin: var(--space-1) 0 0; font-size: 0.75rem; color: var(--color-ink-3); }

  .cert__verify {
    display: inline-block;
    margin-top: var(--space-3);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    border-bottom: 2px solid var(--color-cyan);
  }

  .volunteer-grid { display: grid; gap: var(--space-5); }

  @media (min-width: 900px) {
    .volunteer-grid { grid-template-columns: repeat(2, 1fr); }
  }

  .vol { padding: var(--space-5); }
  .vol__org { margin: 0; }
  .vol__role { margin: var(--space-2) 0 0; font-size: 0.75rem; color: var(--color-ink-3); }
  .vol__when { margin: var(--space-1) 0 var(--space-4); font-size: 0.6875rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-ink-3); }

  .about { max-width: var(--measure); }
  .about__para { margin: 0 0 var(--space-4); }
  .about__signoff { font-size: 0.8125rem; color: var(--color-ink-3); }

  .contact__shout { margin: 0; }
  .contact__line { display: block; }
  .contact__lede { margin: var(--space-6) 0 0; max-width: var(--measure); }

  .contact__links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-5);
    list-style: none;
    padding: 0;
    margin: var(--space-6) 0 0;
  }

  .contact__link {
    font-size: 0.8125rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-bottom: 2px solid var(--color-cyan);
  }

  .contact__actions { margin-top: var(--space-6); }

  .contact__colophon {
    margin: var(--space-8) 0 0;
    font-size: 0.6875rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-ink-3);
  }
```

- [ ] **Step 6: Verify in the browser**

Run: `npm run dev`.

Check:
- Curtin card shows award, "Feb 2022 — Nov 2025", concentrations, CWA 78%, the coursework list and the ComSSA highlight
- Two certification cards, no verify links (no `verifyUrl` supplied)
- Two volunteer cards side by side at 1440px
- About shows the unfilled paragraph as a cyan-pale marked block — this is expected until Brandon writes it
- Contact shows email, GitHub and LinkedIn with correct hrefs, and **no phone number anywhere** (confirm with Ctrl+F for "427")
- The Download CV button opens the print dialogue

- [ ] **Step 7: Verify build**

Run: `npm run typecheck && npm run lint && ALLOW_PLACEHOLDER_CONTENT=true npm run build`
Expected: clean.

- [ ] **Step 8: Commit**

```bash
git add components/sections app/globals.css
git commit -m "Add Education, Volunteer, About and Contact sections

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 10: Compose the page and regenerate the OG image

**Files:**
- Modify: `app/page.tsx`, `app/opengraph-image.tsx`

**Interfaces:**
- Consumes: every section component from Tasks 6–9.
- Produces: the assembled page in the spec's fixed order.

- [ ] **Step 1: Write the final `app/page.tsx`**

```tsx
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Projects } from "@/components/sections/Projects";
import { Proof } from "@/components/sections/Proof";
import { Skills } from "@/components/sections/Skills";
import { Ticker } from "@/components/sections/Ticker";
import { Volunteer } from "@/components/sections/Volunteer";
import { ui } from "@/content";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Proof />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Volunteer />
        <About />
        <Contact />
      </main>
    </>
  );
}
```

- [ ] **Step 2: Rewrite `app/opengraph-image.tsx`**

```tsx
import { ImageResponse } from "next/og";
import { profile, seo } from "@/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = seo.title;

export default function OpengraphImage() {
  // Copy never appears literally in a .tsx — the name is split from content.
  const [firstName, ...restOfName] = profile.name.split(" ");
  const lastName = restOfName.join(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fff",
          color: "#0a0a0a",
          padding: 72,
          border: "16px solid #0a0a0a",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, textTransform: "uppercase" }}>
          {profile.role} · {profile.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 800, letterSpacing: -4, textTransform: "uppercase", lineHeight: 1 }}>
            {firstName}
          </div>
          <div style={{ display: "flex", marginTop: 8 }}>
            <div style={{ display: "flex", background: "#00b8d4", padding: "0 16px", fontSize: 132, fontWeight: 800, letterSpacing: -4, textTransform: "uppercase", lineHeight: 1 }}>
              {lastName}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 2 }}>
          {seo.url.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}
```

Note: `next/og` requires an explicit `display` on every element with children. The name is split from `profile.name` so the surname can carry the cyan slab without a copy string appearing in the `.tsx`.

- [ ] **Step 3: Verify the OG image**

Run: `npm run dev`, open `http://localhost:3000/opengraph-image`.
Expected: a 1200×630 PNG — thick ink frame, "BRANDON" over "HALE" with HALE on a cyan slab, role and location above, domain below.

- [ ] **Step 4: Verify the whole page**

Open `http://localhost:3000` and check the section order matches the spec: Hero, Ticker, Proof, Experience, Projects, Skills, Education, Volunteer, About, Contact. Every nav link scrolls to its section and lands below the sticky header, not underneath it.

- [ ] **Step 5: Verify build**

Run: `npm run typecheck && npm run lint && npm test && ALLOW_PLACEHOLDER_CONTENT=true npm run build`
Expected: all clean.

- [ ] **Step 6: Commit**

```bash
git add app/
git commit -m "Compose the page and regenerate the OG image

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 11: Print stylesheet

The print CV is the only CV artefact, so it must be accurate. It must not contain the mobile number.

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Append the print stylesheet to `app/globals.css`**

At the very end of the file, outside every `@layer`:

```css
/**
 * The print CV. This is the only CV artefact, so it must stay accurate.
 * Everything decorative is removed: colour, shadows, the ticker, the nav and
 * every interactive affordance. Brandon's mobile number appears nowhere in the
 * content, so it cannot leak here.
 */
@media print {
  :root {
    --color-ink: #000;
    --color-ink-2: #000;
    --color-ink-3: #333;
    --color-paper: #fff;
    --color-paper-2: #fff;
    --color-cyan: #000;
    --color-cyan-pale: #fff;
    --border-w: 1px;
    --shadow: none;
    --shadow-lg: none;
    --shadow-press: none;
    --gutter: 0;
    --space-9: 1.2rem;
    --space-10: 1.2rem;
  }

  body {
    background: #fff;
    color: #000;
    font-size: 10.5pt;
    line-height: 1.38;
  }

  .nav,
  .marquee,
  .skip-link,
  .btn,
  .hero__actions,
  .contact__actions,
  .contact__colophon,
  .project__link,
  .cert__verify {
    display: none !important;
  }

  /* Reveals must never leave content hidden on paper. */
  [data-animate] {
    opacity: 1 !important;
    transform: none !important;
  }

  .panel,
  [data-panel] {
    box-shadow: none !important;
    border: 1px solid #000 !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .section {
    padding-block: var(--space-5);
    break-inside: auto;
  }

  .section + .section { border-top: 1px solid #000; }

  .shell { max-width: none; padding-inline: 0; }

  /* The cyan slab and every other cyan fill flatten to plain type. */
  .slab,
  .spec__heading,
  .role__own {
    background: transparent !important;
    color: #000 !important;
    border-color: #000 !important;
    padding-inline: 0;
  }

  .bullet::before {
    background: #000 !important;
    border-color: #000 !important;
  }

  .rich-todo {
    background: transparent !important;
    border-bottom: 1px solid #000;
  }

  .rich-accent { text-decoration-color: #000; }

  .text-display { font-size: 24pt; }
  .text-h1 { font-size: 18pt; }
  .text-h2 { font-size: 14pt; }
  .text-h3 { font-size: 12pt; }
  .text-h4 { font-size: 11pt; }
  .text-lead { font-size: 11pt; }
  .text-metric { font-size: 16pt; }

  .proof-grid,
  .skill-grid {
    border-left: 1px solid #000;
    border-top: 1px solid #000;
  }

  .proof-cell,
  .skill-cell {
    border-right: 1px solid #000;
    border-bottom: 1px solid #000;
    break-inside: avoid;
  }

  a[href^="http"]::after {
    content: " (" attr(href) ")";
    font-size: 8pt;
    word-break: break-all;
  }

  a[href^="mailto"]::after { content: ""; }
}
```

- [ ] **Step 2: Verify the print output**

Run: `npm run dev`, open `http://localhost:3000`, press `Ctrl+P`.

Check:
- No colour blocks, no shadows anywhere
- Nav, ticker, all buttons and the colophon are gone
- Every experience card is intact and none is split across a page break
- Both Intellect Systems stints appear
- The Curtin coursework list is present and legible
- Contact shows the email; GitHub and LinkedIn URLs are printed after their labels
- **No mobile number** — search the preview for "427"
- The document is two to three pages with no orphaned headings

- [ ] **Step 3: Verify with reduced motion**

In devtools → Rendering → Emulate `prefers-reduced-motion: reduce`, reload, then print again. Expected: identical output; nothing is missing because a reveal never fired.

- [ ] **Step 4: Verify build**

Run: `npm run build` with `ALLOW_PLACEHOLDER_CONTENT=true`.
Expected: clean.

- [ ] **Step 5: Commit**

```bash
git add app/globals.css
git commit -m "Add the print stylesheet

Flattens every token to black on white, removes the nav, ticker, buttons
and cyan fills, and forces all reveal states visible so nothing can be
missing from the printed CV.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Task 12: Accessibility pass and CLAUDE.md rewrite

**Files:**
- Modify: `CLAUDE.md`
- Modify: whichever component files the audit turns up

- [ ] **Step 1: Audit heading order**

In devtools console on `http://localhost:3000`:

```js
[...document.querySelectorAll("h1,h2,h3,h4")].map((h) => `${h.tagName} ${h.textContent.trim().slice(0, 40)}`)
```

Expected: exactly one `H1` (the hero headline), then `H2` per section in page order, `H3` per entry. No level is skipped. Fix any component whose heading level is wrong.

- [ ] **Step 2: Audit landmarks and labels**

```js
[...document.querySelectorAll("section")].map((s) => [s.id, s.getAttribute("aria-labelledby"), !!document.getElementById(s.getAttribute("aria-labelledby") || "")])
```

Expected: every section has an `id`, an `aria-labelledby`, and the referenced element exists (third value `true` for all).

- [ ] **Step 3: Verify the ticker is hidden from assistive tech**

```js
document.querySelector(".marquee").getAttribute("aria-hidden")
```

Expected: `"true"`.

- [ ] **Step 4: Verify no cyan text on paper**

```js
[...document.querySelectorAll("*")].filter((el) => {
  const c = getComputedStyle(el).color;
  return c === "rgb(0, 184, 212)";
}).length
```

Expected: `0`. Cyan may only appear as `background-color`, `border-color`, `text-decoration-color` or `outline-color`.

- [ ] **Step 5: Verify the page works with JavaScript disabled**

In devtools → Settings → Debugger → Disable JavaScript, then hard reload.

Expected: every section is fully readable, nothing invisible, no blank regions. The ticker is static. The two `window.print()` buttons do nothing — acceptable, since `Ctrl+P` still works and the nav CV button is a progressive enhancement.

- [ ] **Step 6: Verify every breakpoint in the definition of done**

In devtools device toolbar, check the page at **390px, 768px, 1440px and 2560px**.

Expected at each:
- No horizontal scroll on `<body>`. Verify with `document.body.scrollWidth <= window.innerWidth`.
- No text clipped or overlapping; the hero headline never overflows its column
- Grid borders stay single-weight — no doubled 4px seams where cells meet
- At 2560px the `--container-max: 1200px` shell stays centred and the ticker still runs full-bleed
- At 768px the hero spec card has stacked below the copy and the nav links are hidden

- [ ] **Step 7: Run Lighthouse**

Run: `ALLOW_PLACEHOLDER_CONTENT=true npm run build && npx serve@latest out -l 3000`, then Lighthouse in Chrome against `http://localhost:3000` in an incognito window.

Expected: Accessibility 100, Performance 95+, CLS 0. If accessibility is below 100, fix the reported issue and re-run before proceeding.

- [ ] **Step 8: Rewrite `CLAUDE.md`**

```markdown
# Project rules

Personal portfolio and CV site for Brandon Hale. Software engineer, Perth WA.

## Source of truth

The design is a neo-brutalist system: paper ground, ink borders, hard offset
shadows, one cyan accent, uppercase Inter display type and JetBrains Mono
labels. It is specified in
`docs/superpowers/specs/2026-07-23-neo-brutalist-cv-redesign-design.md`.

Design tokens live in `app/globals.css` under `:root`. **Read that file before
writing any component.** Every colour, border weight, shadow offset, type size
and easing curve is already decided there. Compose them; do not invent new ones.

If a value is not in `globals.css` and not in the spec, ask before inventing it.

## Non-negotiables

- **Content is data.** No copy hardcoded in JSX. Everything comes from typed
  objects in `content/`.
- **The hard offset shadow never gets a blur radius**, and is never a colour
  other than ink. It is the signature of the system.
- **Cyan is never a text colour on paper.** `#00b8d4` fails WCAG AA at small
  sizes. Use it as a background behind ink type, as a border, as an underline,
  or for large decorative elements only.
- **Progressive enhancement.** Content is visible without JS. Elements are only
  staged hidden after Motion has successfully loaded. A failed animation
  library must never produce a blank page.
- **`prefers-reduced-motion` is respected everywhere.** Reduced motion means no
  transforms and no marquee.
- **Print stylesheet is a feature, not an afterthought.** `Ctrl+P` produces a
  clean black-on-white CV. It is the only CV artefact, so it must stay accurate.
- **Brandon's mobile number appears nowhere** — not on screen, not in print,
  not in metadata. Email, GitHub and LinkedIn only.
- **Keyboard focus is always visible.** 3px cyan outline, 3px offset.
- **Australian English** in all copy.

## Anti-goals

Do not soften the design. Specifically, do not:

- Replace hard offset shadows with soft blurred drop shadows
- Add rounded corners, gradients, or glassmorphism
- Reduce the border weight below 2px, or lighten ink below `#0a0a0a`
- Introduce a second accent colour
- Add a hero illustration, blob, or 3D scene
- Reintroduce scroll-scrubbed animation, sticky-stacking sections, or
  scroll-velocity coupling — the motion budget is deliberately small
- Centre the body text or introduce a narrow max-width reading column outside
  About and the contact lede

The design's conviction is the point. Restraint in motion, not in form.

## Style

- TypeScript strict. No `any`.
- Server components by default. `"use client"` only where Motion or
  `window.print()` requires it.
- Tailwind for layout and spacing. CSS custom properties for the design tokens.
- Component-level styling goes in the `@layer components` block in
  `app/globals.css`, using BEM-ish class names, not inline styles.
- Meaningful names, minimal comments, no dead code.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm test` | Vitest — content model and date formatting |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run check:content` | Fails while placeholder copy survives |
| `npm run build` | Static export. Runs `check:content` first. |

Set `ALLOW_PLACEHOLDER_CONTENT=true` to build for local preview while content
gaps remain.

## Outstanding content

`profile.about` is still an unfilled placeholder. It is Brandon's to write and
must not be auto-generated from the resume summary — that is positioning copy
and reads like a cover letter.
```

- [ ] **Step 9: Final verification**

Run: `npm run typecheck && npm run lint && npm test && ALLOW_PLACEHOLDER_CONTENT=true npm run build`
Expected: all clean.

Run: `npm run check:content`
Expected: exit 1, reporting exactly one gap — `content.profile.about[0][0]`. This is correct: the production build must stay blocked until Brandon writes that paragraph.

- [ ] **Step 10: Commit**

```bash
git add CLAUDE.md components/ app/
git commit -m "Accessibility pass and rewrite CLAUDE.md for the new design

CLAUDE.md previously described the retired band-and-poster design and its
anti-goals forbade this one. Replaced with rules for the neo-brutalist
system, including the cyan contrast constraint and the mobile-number rule.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Notes for the implementer

**The one outstanding content gap is intentional.** `profile.about` stays a
placeholder and `npm run check:content` stays red until Brandon writes that
paragraph. Do not fill it from the resume summary. Use
`ALLOW_PLACEHOLDER_CONTENT=true` for every build until then.

**`content/life.ts` is deliberately orphaned**, not deleted. It is no longer
exported from `content/index.ts`. Leave it on disk.

**Certifications have no verify URLs yet.** The `verifyUrl`/`verifyLabel`
fields are optional and the component already handles their absence. Adding
Credly URLs to `content/education.ts` is all that is needed later.

**Projects have no `href` yet.** `mockingbirdai.com.au` belongs to the
Mockingbird *role*, which lives in Experience. If Brandon later wants a link on
a project card, adding `href` is enough — `Panel lift` is already wired to it.
