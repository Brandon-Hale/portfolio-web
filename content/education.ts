import { strong, type Certification, type Education, type Program } from "./types";

export const degrees: Education[] = [
  {
    org: "Queensland University of Technology",
    mark: { initials: "QUT" },
    award: "Graduate Diploma in Artificial Intelligence",
    end: "2027",
    expected: true,
    concentrations: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
    ],
  },
  {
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
  },
];

export const programs: Program[] = [
  {
    id: "launchlab-ai",
    name: "LaunchLAB AI",
    org: "Bloom · WADSIH · Microsoft · Curtin",
    mark: { initials: "LL" },
    start: "2026-07",
    end: "2026-10",
    blurb: [
      "Western Australia's only AI startup incubator. Ten weeks of taking one AI product from idea to something real, with mentoring from Microsoft, Atlassian, VGW and the WA Data Science Innovation Hub, and a cohort of fifteen technical founders doing the same. Accepted for ",
      strong("Mockingbird"),
      ".",
    ],
    tags: ["AI products", "Startup accelerator", "Mentoring"],
    href: "https://www.bloom.org.au/program/launchlab",
  },
  {
    id: "curtin-ignition",
    name: "Curtin Ignition",
    org: "Curtin University",
    mark: { initials: "CI" },
    start: "2026-08",
    end: "2026-08",
    blurb:
      "Fifteen years of turning ideas into ventures, and more than 900 founders through it. One intensive week of building out a business model, testing it against people who have done it before, and pitching the result to a panel of founders and investors.",
    tags: ["Venture building", "Business modelling", "Pitching"],
    href: "https://www.curtin.edu.au/study/professional-development/executive-education/ignition/",
  },
];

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
