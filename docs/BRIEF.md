# Build brief: brandonhale.dev

Turn the approved single-file prototype into a production Next.js site.

---

## Kickoff prompt

Paste this into Claude Code as the first message:

> Read `CLAUDE.md`, `docs/BRIEF.md` and `reference/index.html` in full before
> writing anything. The HTML file is an approved design prototype and the
> visual source of truth. Your job is to port it to Next.js with the content
> extracted into typed data files, not to redesign it.
>
> Start by scaffolding the project and building the design token layer and the
> `Band` primitive. Show me that plus the hero before moving on. Do not build
> the whole site in one pass.

---

## 1. What exists

`reference/index.html` is a complete, working prototype: ~37KB, no build step,
Motion loaded from CDN. It renders the full page including all animations.

It has been reviewed and approved. Three things about it are deliberate and
must survive the port:

1. **Colour-blocked full-bleed sections.** The page changes ground colour as you
   scroll. The header inverts to match.
2. **Architectural type.** Archivo variable font at 125% width, weight 900,
   running up to 17.5vw.
3. **Sticky-stacking experience posters.** Each role pins under the header, then
   scales down and dims as the next slides over it. This is the signature
   element of the site.

---

## 2. Stack

| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js 15, App Router | Static export is fine; there is no server logic |
| Language | TypeScript, strict | |
| Styling | Tailwind + CSS custom properties | Tokens as CSS vars, not Tailwind theme values, because band colours cascade |
| Animation | `motion` (React) | `npm i motion`, import from `motion/react` |
| Fonts | `next/font/google` | Self-hosted, avoids CDN latency and layout shift |
| Hosting | AWS Amplify | Matches the Mockingbird setup |

Do not add a CMS, a component library, or a state manager. There is nothing to
manage.

---

## 3. Design tokens

Port these exactly. They live in `app/globals.css` as `:root` custom properties.

### Colour

```css
--ice:   #DCE1F2;  /* pale periwinkle ground */
--ink:   #0A0C14;  /* near black */
--blue:  #1F2DE8;  /* ultramarine */
--cream: #F2EFE6;  /* type on dark */
--flare: #FF4A17;  /* hot orange accent */
--dim:   #5C6480;  /* muted text on ice */
```

### Band system

The critical mechanic. Each section sets a ground colour and overrides four
contextual variables that everything inside it reads from:

```css
.band--ice   { background: var(--ice);   color: var(--ink);   --hair: rgba(10,12,20,.16);   --muted: var(--dim); }
.band--ink   { background: var(--ink);   color: var(--cream); --hair: rgba(242,239,230,.2); --muted: #8A90A8; }
.band--blue  { background: var(--blue);  color: var(--cream); --hair: rgba(242,239,230,.32);--muted: #B9C0F5; }
.band--flare { background: var(--flare); color: var(--ink);   --hair: rgba(10,12,20,.28);   --muted: #4A1A08; }
```

Build a `<Band variant="ice" | "ink" | "blue" | "flare" hud="dark" | "light">`
primitive. Every section uses it. Child components must never hardcode a colour;
they use `currentColor`, `var(--hair)` and `var(--muted)`.

### Section rhythm

Fixed order. Do not reshuffle.

| Section | Band | HUD |
|---|---|---|
| Hero | ice | dark |
| About | ice | dark |
| Experience | ink | light |
| Projects | ice | dark |
| Skills | flare | dark |
| Education + certifications | ice | dark |
| Off the clock | blue | light |
| Contact | ink | light |

### Type

```
Display  Archivo, variable, wdth 62..125, wght 400..900
         Used at font-stretch: 125%, weight 900, letter-spacing -0.045em,
         line-height 0.82, uppercase
Body     IBM Plex Sans, 400/500 + italic
Utility  IBM Plex Mono, 400/500, 0.68rem, letter-spacing 0.16em, uppercase
```

Scale, all `clamp()`:

| Role | Size |
|---|---|
| Hero name | `clamp(3.6rem, 17.5vw, 17rem)`, tracking `-0.055em` |
| Contact shout | `clamp(3rem, 14vw, 13rem)` |
| Poster org name | `clamp(2.1rem, 8vw, 6.5rem)` |
| Section heading | `clamp(2.2rem, 7vw, 6rem)` |
| Project row name | `clamp(1.9rem, 6vw, 4.5rem)` |
| Pull quote | `clamp(1.5rem, 3.4vw, 2.9rem)`, wght 700, stretch 100% |
| Body | 16px / 1.5 |

### Layout

```
--gutter: clamp(1.25rem, 5vw, 5.5rem);
--hud: 52px;
Band padding: clamp(4rem, 9vw, 8rem) var(--gutter);
```

No max-width container. Sections run edge to edge; the gutter does the work.

---

## 4. Content model

All copy moves out of markup into `content/`. Types in `content/types.ts`.

```ts
export interface Mark {
  /** Fallback initials, shown when no logo file is present. */
  initials: string;
  /** Path under /public, e.g. "/logos/rac.svg". */
  logo?: string;
}

export interface Role {
  id: string;
  org: string;
  mark: Mark;
  title: string;
  /** "2026-01" */
  start: string;
  /** null means present */
  end: string | null;
  location: string;
  bullets: string[];
  tags: string[];
  /** Renders in flare rather than blue. Use for Brandon's own ventures. */
  own?: boolean;
}

export interface Project {
  id: string;
  name: string;
  /** Optional segment rendered in the accent colour, e.g. "bird" in "Mockingbird". */
  nameAccent?: string;
  mark: Mark;
  year: string;
  kind: string;
  role: string;
  blurb: string;
  tags: string[];
  href?: string;
}

export interface Education {
  org: string;
  mark: Mark;
  award: string;
  start: string;
  end: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  mark: Mark;
  year?: string;
  /** Credly or equivalent. Renders a verify link when present. */
  verifyUrl?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface LifeCard {
  eyebrow: string;
  title: string;
  body: string;
  stats: { value: string; label: string }[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  availability: string;
  tagline: string;
  lede: string;
  about: string[];
  email: string;
  github: string;
  linkedin: string;
}
```

Files: `profile.ts`, `roles.ts`, `projects.ts`, `education.ts`,
`certifications.ts`, `skills.ts`, `life.ts`, plus `marquee.ts` for the two
ticker rows.

Seed every file from the prototype's current content verbatim.

---

## 5. Structure

```
app/
  layout.tsx           fonts, metadata, global CSS
  page.tsx             composes the sections in order
  globals.css          tokens, band system, print stylesheet
  opengraph-image.tsx  generated OG card
components/
  Band.tsx             ground colour + HUD signal
  Hud.tsx              client. Fixed header, progress bar, nav, invert logic
  Mark.tsx             logo slot with initials fallback
  Reveal.tsx           client. inView wrapper
  Tags.tsx
  sections/
    Hero.tsx           client, scroll scrub
    About.tsx
    Experience.tsx     client, sticky stack
    Projects.tsx
    Skills.tsx         client, marquee
    Education.tsx
    Life.tsx
    Contact.tsx
content/
  types.ts + data files
public/
  logos/               drop-in SVGs
  me.jpg
reference/
  index.html           the prototype
docs/
  BRIEF.md
```

---

## 6. Motion spec

Import from `motion/react`. Standard easing throughout is
`ease: [0.16, 1, 0.3, 1]`, referred to below as `out`.

| Element | Behaviour | Params |
|---|---|---|
| Hero name lines | Rise out of a clipping mask (`overflow: hidden` wrapper, inner `y: 110% → 0%`) | 1s, stagger 0.08, `out` |
| Hero meta | Fade and lift, children staggered | 0.7s, stagger 0.05, `out` |
| Hero foot | Fade and lift | 0.8s, delay 0.55, `out` |
| Hero block | Scroll-scrubbed `y: 0 → -90`, `opacity: 1 → 0.15` | `useScroll` offset `["start start", "end start"]` |
| Experience posters | CSS `position: sticky`, `top: calc(var(--hud) + 1.5rem + i * 16px)`. Each poster scrubs `scale: 1 → 0.94`, `opacity: 1 → 0.55` as it exits. Last poster does not scrub. | offset `["start start", "end start"]` |
| Marquee | Two tracks, opposite directions, `x: 0% → -50%`, linear, infinite | 32s duration |
| Marquee speed | Accelerates with scroll velocity: `speed = min(6, 1 + abs(velocity) / 700)` | `useVelocity(scrollY)` |
| Section reveals | Fade and lift on enter | 0.7s, `out`, `amount: 0.15`, once |
| Progress bar | `scaleX` bound to page scroll progress | `useScroll().scrollYProgress` |
| HUD invert | Toggles when a band crosses under the header strip | `inView` margin `-52px 0px -99% 0px` |
| Project rows | CSS only: invert to ink ground on hover, 260ms | not Motion |

### React port notes

The prototype uses the vanilla API. In React, prefer:

- `useScroll({ target, offset })` + `useTransform` over `scroll(animate(...))`
- `motion.div` with `style={{ y, opacity }}` bound to motion values
- `useVelocity` for the marquee, driving `animation.speed` via a ref
- `useReducedMotion()` as an early return that renders the static layout

Do not reintroduce the manual `motion-ready` class dance. In React, guard by
rendering the plain element when `useReducedMotion()` is true, and let
`initial`/`whileInView` handle staging otherwise.

---

## 7. Print stylesheet

Triggered by the `CV ↓` button in the header and `Download CV` in the contact
section, both calling `window.print()`.

Rules, already in the prototype under `@media print`:

- Override every token to black on white
- Hide: header, progress bar, marquee, links, colophon, portrait, scroll cue
- Force all reveal states to `opacity: 1`, no transforms
- Unpin sticky posters, remove their borders and backgrounds
- Body 10.5pt / 1.38, hero name 26pt, all other display type 15pt
- Poster bullets collapse from two columns to one
- `break-inside: avoid` on posters, project rows and life cards

Verify manually: print preview should be a legible two-page CV with no colour
blocks and no orphaned headings.

---

## 8. Metadata and SEO

- Title: `Brandon Hale — Software Engineer, Perth`
- Description: one sentence covering RAC and Mockingbird
- `opengraph-image.tsx` using `next/og`: name in Archivo Black on the ice
  ground, role and location in mono beneath. Reuse the exact hero tokens.
- `robots.txt`, `sitemap.ts`
- `Person` JSON-LD in `layout.tsx`: name, jobTitle, worksFor, alumniOf, sameAs
  for GitHub and LinkedIn

---

## 9. Accessibility

- Semantic landmarks: one `<header>`, one `<main>`, `<section>` per band with
  `aria-labelledby` pointing at its heading
- Heading order: single `h1` (the name), `h2` per section, `h3` per entry
- Marquee is decorative: `aria-hidden="true"`. The skills grid below it carries
  the real content.
- Contrast: verify cream on flare and ink on flare both clear WCAG AA at their
  rendered sizes. Adjust `--flare` lightness rather than the type if either
  fails.
- Focus: 3px `--flare` outline, 3px offset, on every interactive element
- Marks are decorative next to a visible org name, so `alt=""` on logo images

---

## 10. Content gaps

The prototype marks every gap with `.todo` in orange. These are Brandon's to
fill, not yours to invent. Keep the visual marker in dev, and add a build-time
check that fails if any `todo` content survives into a production build.

Outstanding:

- RAC start date
- Thales: dates, job title, two bullets, tech tags
- AIM: dates, job title, two bullets, tech tags
- One RAC bullet containing a metric
- Projects two and three, or delete them
- Curtin start date, exact award name, capstone line, any honours
- Certification years and Credly verify URLs
- About paragraph three
- Tournament win count
- Optional third "off the clock" card
- Real email, GitHub and LinkedIn URLs
- Availability status
- Photo at `public/me.jpg`
- Logo SVGs in `public/logos/`

---

## 11. Definition of done

- [ ] Renders identically to `reference/index.html` at 390px, 768px, 1440px and 2560px
- [ ] No copy string appears in any `.tsx` file outside `content/`
- [ ] JS disabled: full page readable, nothing invisible
- [ ] `prefers-reduced-motion: reduce`: no transforms, posters unpinned, marquee static
- [ ] Print preview produces a clean CV
- [ ] Lighthouse: 100 accessibility, 95+ performance
- [ ] No CLS from font loading
- [ ] `tsc --noEmit` and `eslint` both clean
- [ ] Build fails if placeholder content is still present

---

## 12. Suggested order

1. Scaffold, fonts, tokens, `Band` primitive
2. Hero and HUD, including the invert logic
3. Experience sticky stack. This is the hardest part and the signature. Do it
   early, while there is room to adjust.
4. Remaining sections
5. Print stylesheet
6. Metadata, OG image, JSON-LD
7. Accessibility and Lighthouse pass
8. Deploy

Stop and show work after each of steps 1, 2 and 3.
