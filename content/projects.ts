import { accent, type Project } from "./types";

/** Newest first, by start date. */
export const projects: Project[] = [
  {
    id: "pit-marketdata",
    name: ["Point-in-Time ", accent("Market Data")],
    mark: { initials: "PIT" },
    role: "Creator · open-source",
    start: "2026-09",
    end: "2026-09",
    kind: "Data infrastructure",
    blurb:
      "A warehouse for US equity data built so a backtest can only ever see what was knowable on the day, rather than history a vendor has quietly rewritten underneath it. Every fact carries both the date it is about and the instant it was learned, so asking what Apple closed at on 15 June 2020 returns $342.99 — not the $85.75 it was re-based to after the split. A scheduled Lambda ingests to Parquet on S3, DynamoDB holds the watchlist and cursors, and DuckDB reads the files in place.",
    tags: [
      "C#",
      "AWS Lambda",
      "S3",
      "DynamoDB",
      "EventBridge",
      "Terraform",
      "DuckDB",
    ],
    href: "https://github.com/Brandon-Hale/pit-marketdata",
  },
  {
    id: "prediction-market-bot",
    name: ["Poly", accent("market"), " Trading Bot"],
    mark: { initials: "PM" },
    role: "Creator · open-source",
    start: "2026-05",
    end: "2026-06",
    kind: "Trading system",
    blurb:
      "Tracks weather data for cities around the world, models the odds of each temperature outcome from a 31-member forecast ensemble, and compares that against what Polymarket is charging. Where the edge is big enough it places a paper bet and follows it to settlement to see whether the model was right. It usually came out ahead.",
    tags: ["Python", "FastAPI", "React", "TypeScript", "Quantitative modelling"],
    href: "https://github.com/Brandon-Hale/polymarket-kalshi-weather-bot",
  },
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
    id: "twenty-questions",
    name: ["20 ", accent("Questions")],
    mark: { initials: "20" },
    role: "Creator · side project",
    start: "2026-02",
    end: "2026-02",
    kind: "Side project",
    blurb:
      "The parlour game with Claude as the questioner. You think of something, the model narrows it down across easy, medium and hard modes, and the guesses get uncomfortably good.",
    tags: ["Next.js", "React", "Tailwind CSS", "Claude API"],
    href: "https://20qs.brandonhaledev.com/",
  },
  {
    id: "oscar",
    name: "Oscar",
    mark: { initials: "OS" },
    role: "Australian Institute of Management WA",
    start: "2024-08",
    end: "2026-04",
    kind: "Internal platform",
    blurb:
      "Course scheduling, staff assignment, materials management and stakeholder communications in one platform. An ASP.NET Core backend spanning several SQL Server databases, with Microsoft Graph for authentication and automated correspondence, role-based access and generated documents.",
    tags: ["C#", "ASP.NET Core", "SQL Server", "React", "TypeScript", "Microsoft Graph"],
  },
  {
    id: "drone-tracking",
    name: ["AI Drone ", accent("Tracking")],
    mark: { initials: "DT" },
    role: "Thales",
    start: "2024-02",
    end: "2024-11",
    kind: "Defence research",
    blurb:
      "A tracking tool that turns crowd-reported drone sightings into probable operator locations. Sightings submitted through an interactive map feed machine learning models that estimate position and movement, built across the full lifecycle in an Agile team.",
    tags: ["Python", "Java", "Machine learning", "Computer vision"],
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
