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
