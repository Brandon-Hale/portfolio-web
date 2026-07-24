# Project rules

Personal portfolio and CV site for Brandon Hale. Software engineer, Perth WA.

## The app

A single-page Next.js app, statically exported. One route renders every section
in order: hero, proof, experience, projects, skills, education, volunteering,
about, contact. There are no other pages and no server runtime.

- `app/` — layout, the page, metadata, structured data, and `globals.css`.
- `components/` — presentational pieces. `components/sections/` holds one
  component per section of the page.
- `content/` — every word on the site, as typed objects. The types in
  `content/types.ts` define the content model; each other file is one slice of
  it. Copy changes belong here, not in JSX.

Adding a section means a content file, a section component, and an entry in
`content/site.ts` (`sections` for the heading, `nav` if it needs a nav link).

## Source of truth

The design is a neo-brutalist system: paper ground, ink borders, hard offset
shadows, one cyan accent, uppercase Inter display type and JetBrains Mono
labels.

`app/globals.css` is the specification. Design tokens live there under `:root`.
**Read that file before writing any component.** Every colour, border weight,
shadow offset, type size and easing curve is already decided there. Compose
them; do not invent new ones.

If a value is not in `globals.css`, ask before inventing it.

## Non-negotiables

- **Content is data.** No copy hardcoded in JSX. Everything comes from typed
  objects in `content/`. Punctuation separators (`·`, `—`, `→`) are glyphs, not
  copy, and may stay inline in JSX.
- **The hard offset shadow never gets a blur radius**, and is never a colour
  other than ink. It is the signature of the system.
- **Cyan is never a text colour on paper.** `#00b8d4` fails WCAG AA at small
  sizes. Use it as a background behind ink type, as a border, as an underline,
  or for large decorative elements only.
- **Progressive enhancement.** Content is visible without JS. Elements are only
  staged hidden after Motion has successfully loaded. A failed animation
  library must never produce a blank page.
- **`prefers-reduced-motion` is respected everywhere.** Reduced motion means no
  transforms and no marquee.
- **There is no CV artefact.** No download, no print stylesheet, no PDF. The
  page itself is the CV, and contact is the only call to action.
- **Brandon's mobile number appears nowhere** — not on screen, not in metadata.
  Email and the profile links in `content/site.ts` only.
- **Keyboard focus is always visible.** 3px cyan outline, 3px offset.
- **Links that leave the site open in a new tab.** Any anchor whose href can be
  external spreads `targetProps(href)` from `lib/links.ts`; in-page anchors and
  `mailto:` stay in the tab.
- **Australian English** in all copy.

## Anti-goals

Do not soften the design. Specifically, do not:

- Replace hard offset shadows with soft blurred drop shadows
- Add rounded corners, gradients, or glassmorphism
- Reduce the border weight below 2px, or lighten ink below `#0a0a0a`
- Introduce a second accent colour
- Add a hero illustration, blob, or 3D scene
- Reintroduce scroll-scrubbed animation, sticky-stacking sections, or
  scroll-velocity coupling — the motion budget is deliberately small
- Centre the body text or introduce a narrow max-width reading column outside
  About and the contact lede

The design's conviction is the point. Restraint in motion, not in form.

## Style

- TypeScript strict. No `any`.
- Server components by default. `"use client"` only where Motion requires it.
- All styling is hand-written CSS in `app/globals.css`, driven by the custom
  properties under `:root`. Tailwind is present for its preflight reset only —
  no utility classes, no `@apply`.
- Component-level styling goes in the `@layer components` block in
  `app/globals.css`, using BEM-ish class names, not inline styles.
- Meaningful names, minimal comments, no dead code.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm test` | Vitest — date formatting |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run build` | Static export to `out/` |

## Content

Everything on the page is Brandon's own claim about his own work, so treat it
as his to write:

- Do not invent skills, tools, employers, metrics or dates. If a fact is not
  already in `content/`, ask for it.
- Do not generate first-person voice copy — the about paragraphs, the lede,
  the tagline — from resume material. That reads like a cover letter. Draft
  only from what Brandon actually says, and offer it back for a rewrite.
- Unfinished copy is modelled as a `todo()` segment and renders as a visible
  marker on the page. Nothing fails the build over it, so check the page
  before deploying.
