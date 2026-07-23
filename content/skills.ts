import { todo, type SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript / JavaScript", "Python", "SQL", [todo("[C# / Java?]")]],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "HTML & CSS", "Motion"],
  },
  {
    label: "Backend & data",
    items: ["Node.js", "PostgreSQL", "Prisma", "Supabase", "REST APIs"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "Azure", "GitHub Actions", "Vercel"],
  },
  {
    label: "Testing",
    items: [
      "Playwright",
      "End-to-end automation",
      "Unit & integration",
      "CI test pipelines",
    ],
  },
  {
    label: "Ways of working",
    items: ["Agile delivery", "Code review", "Technical writing", "Stakeholder comms"],
  },
];
