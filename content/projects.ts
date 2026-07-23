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
