import { accent, todo, type LifeCard, type Rich } from "./types";

/** The pull quote that opens the Off the clock band. */
export const lifeQuote: Rich = [
  "Most of what I know about doing something properly, I learned from doing it badly a few ",
  accent("thousand times"),
  " first.",
];

export const life: LifeCard[] = [
  {
    eyebrow: "Since I could hold a bat",
    title: "Baseball",
    body: "National and international level, including representing Australia at an international club competition. Nothing teaches you to debug a habit like a batting slump.",
    stats: [
      { value: "National", label: "and international" },
      { value: "Australia", label: "club representative" },
    ],
  },
  {
    eyebrow: "When the sun goes down",
    title: "Ranked",
    body: "Top 500 in the OCE region for both Overwatch and Call of Duty, with tournament wins along the way. Same instinct as the day job: find the bottleneck, drill it, measure again.",
    stats: [
      { value: "Top 500", label: "OCE, two titles" },
      { value: [todo("[N]")], label: "tournament wins" },
    ],
  },
  {
    eyebrow: [todo("Optional third card")],
    title: [todo("Something")],
    body: [
      todo(
        "Music, cooking, keyboards, a podcast you will not shut up about. One more thing that is not code makes the page feel like a person. Delete the card if two is enough.",
      ),
    ],
  },
];
