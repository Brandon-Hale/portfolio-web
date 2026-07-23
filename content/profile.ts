import { strong, todo, type Profile } from "./types";

export const profile: Profile = {
  name: "Brandon Hale",
  role: "Software engineer",
  location: "Perth, Western Australia",
  availability: "",
  tagline: "I build software and prove it works.",
  lede: [
    "Associate Software Engineer at ",
    strong("RAC"),
    ", building myRAC — the app West Australians open when their car will not start. Technical co-founder of ",
    strong("Mockingbird"),
    ", an AI platform that turns plain-English instructions into persona-driven end-to-end tests.",
  ],
  about: [
    [
      todo(
        "[Two or three sentences on what got you into this, in your own voice. What you were doing before Curtin, what made you pick software, what you are still curious about. Not the resume summary — that is positioning copy and reads like a cover letter. This is the paragraph people remember.]",
      ),
    ],
  ],
  signoff: "— Brandon",
  photoAlt: "Brandon Hale",
  email: "b_hale@outlook.com.au",
  github: "https://github.com/Brandon-Hale",
  linkedin: "https://www.linkedin.com/in/brandon-hale-",
};
