import { accent, todo, type Project } from "./types";

export const projects: Project[] = [
  {
    id: "mockingbird",
    name: ["Mocking", accent("bird")],
    mark: { initials: "MB" },
    year: "2026",
    kind: "Startup · live",
    blurb:
      "A testing platform that reads your app, writes the end-to-end suite, and runs it on every deploy. I built the whole stack: multi-tenant infrastructure, the AI test-generation pipeline, auth and billing.",
    tags: ["Next.js", "TypeScript", "Supabase", "Claude API", "Route 53"],
    href: "#",
  },
  {
    id: "project-two",
    name: [todo("Project two")],
    mark: { initials: "??" },
    year: [todo("[year]")],
    kind: [todo("[type]")],
    blurb: [
      todo(
        "Two sentences: what it does, and the hardest part you solved. A capstone, a side project or something open source all work here.",
      ),
    ],
    tags: [[todo("tech used")]],
    href: "#",
  },
  {
    id: "project-three",
    name: [todo("Project three")],
    mark: { initials: "??" },
    year: [todo("[year]")],
    kind: [todo("[type]")],
    blurb: [
      todo(
        "Delete this row if two projects is the honest number. Three thin entries read weaker than two strong ones.",
      ),
    ],
    tags: [[todo("tech used")]],
    href: "#",
  },
];
