import { todo, type Certification, type Education } from "./types";

export const education: Education = {
  org: "Curtin",
  mark: { initials: "CU" },
  award: [
    "Bachelor of Computing, Software Engineering",
    todo(" [confirm award name]"),
    " · ",
    todo("[start]"),
    " — Nov 2025",
  ],
  location: "Perth, WA",
  highlights: [
    [todo("[Capstone or final-year project: one line on what you built and what it did.]")],
    [todo("[Any award, prize, GPA or leadership role worth naming. Delete if there is nothing.]")],
  ],
  tags: ["Software engineering", "Algorithms", "Databases", [todo("key units")]],
};

export const certifications: Certification[] = [
  {
    name: "Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    mark: { initials: "AWS" },
    year: [todo(" · [year]")],
    verifyUrl: "#",
    verifyLabel: "Credly ↗",
    verifyTodo: true,
  },
  {
    name: "Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    mark: { initials: "AZ" },
    year: [todo(" · [year]")],
    verifyUrl: "#",
    verifyLabel: "Verify ↗",
    verifyTodo: true,
  },
  {
    name: "Curtin Ignition",
    issuer: "Scholarship recipient · 2026",
    mark: { initials: "CI" },
    verifyLabel: "Accelerator",
  },
];
