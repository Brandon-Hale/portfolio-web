import { accent, strong, todo, type Profile } from "./types";

export const profile: Profile = {
  name: "Brandon Hale",
  role: "Software engineer",
  location: "Perth, Western Australia",
  availability: [todo("[open to work]")],
  tagline: "I build software and prove it works.",
  lede: [
    "Associate Software Engineer at ",
    strong("RAC"),
    ", building ",
    strong("myRAC"),
    ". Co-founder and CTO of ",
    strong("Mockingbird"),
    ", an AI-powered end-to-end browser testing platform.",
  ],
  about: [
    [
      "I care more about whether it still works next month than whether it ",
      accent("demoed well"),
      " today.",
    ],
    [
      "That is most of the reason I ended up co-founding a testing company. By day I am on the ",
      strong("Digital Experience team at RAC"),
      ", working on myRAC, the app West Australians open when their car will not start. By night I am CTO of ",
      strong("Mockingbird"),
      ", which my co-founder and I started in early 2026 to make end-to-end testing something teams actually keep doing after week three.",
    ],
    [
      todo(
        "[Two or three sentences on what got you into this. What you were doing before Curtin, what made you pick software, what you are still curious about. The honest version, not the cover-letter version. This is the paragraph people remember.]",
      ),
    ],
  ],
  signoff: "— Brandon",
  photoAlt: "Brandon Hale",
  email: "you@example.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};
