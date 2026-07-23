import { strong, type Profile } from "./types";

export const profile: Profile = {
  name: "Brandon Hale",
  role: "Software engineer",
  location: "Perth, Western Australia",
  availability: "",
  tagline: "I build software and prove it works.",
  lede: [
    "Associate Software Engineer at ",
    strong("RAC"),
    ", building myRAC, the app West Australians open when their car will not start. Technical co-founder of ",
    strong("Mockingbird"),
    ", an AI platform that turns plain-English instructions into persona-driven end-to-end tests.",
  ],
  about: [
    [
      "I have always been around computers. Long before it was a career, I was the one pulling things apart to see how they worked and putting them back together slightly differently. That has not changed. I still get the same pull from ",
      strong("picking up something new and making it work"),
      ".",
    ],
    [
      "Away from the keyboard it is mostly gaming, and the same instinct shows up there: learn the system, find its edges, get good at it. The rest of my energy goes into being a better version of myself than I was last year.",
    ],
  ],
  signoff: "— Brandon",
  photoAlt: "Brandon Hale",
  email: "b_halebiz@outlook.com",
  github: "https://github.com/Brandon-Hale",
  linkedin: "https://www.linkedin.com/in/brandon-hale-",
  x: "https://x.com/Brandon__Hale",
};
