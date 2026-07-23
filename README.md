# brandonhale.dev

Personal portfolio and CV site for Brandon Hale — software engineer, Perth WA.

Next.js 15 (App Router, static export) + TypeScript strict, Tailwind for layout
with CSS custom properties for the design tokens, and `motion` for animation.
The approved visual source of truth is `reference/index.html`; this app is a
faithful port of it with all copy extracted into typed data under `content/`.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build + static export to `out/`. Runs the content check first and **fails if any placeholder copy remains** (see below). |
| `npm run check:content` | Standalone placeholder-content check |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |

## Content model

All copy lives in `content/` as typed objects — nothing editorial is hardcoded
in JSX. Types are in `content/types.ts`. A field that may contain an unfilled
gap is a `Rich` value: a finished string, or a list of segments where a
`{ todo }` segment is a placeholder rendered in the flare accent (and flagged by
the build check). `{ strong }` and `{ accent }` segments carry emphasis.

Data files: `profile.ts`, `roles.ts`, `projects.ts`, `education.ts` (also
certifications), `skills.ts`, `life.ts`, `marquee.ts`, `site.ts`.

## Placeholder gate

The prototype marks every unfilled gap with an orange `.todo` marker. Those are
Brandon's to fill. `scripts/check-content.ts` walks all content and **fails the
production build** while any placeholder survives, because the print stylesheet
is the only CV artefact and must stay accurate.

To build a preview while content is still being filled in:

```bash
ALLOW_PLACEHOLDER_CONTENT=true npm run build
```

Outstanding gaps are listed by the check (and in `docs/BRIEF.md` §10): RAC start
date, Thales/AIM details, a metric bullet, projects two/three, Curtin dates and
capstone, certification years and verify URLs, about paragraph three, tournament
count, an optional third life card, real email/GitHub/LinkedIn, a photo at
`public/me.jpg` (set `profile.photo`), and logo SVGs in `public/logos/`.

## Design system

- **Bands.** Every section is a `<Band variant hud>` that sets a full-bleed
  ground colour and overrides the contextual `--hair`/`--muted` variables that
  children read from. Do not hardcode colours in children — use `currentColor`,
  `var(--hair)`, `var(--muted)`.
- **Tokens** live in `app/globals.css` as `:root` custom properties.
- **Motion** respects `prefers-reduced-motion` everywhere: no transforms, no
  scroll scrubbing, static marquee, unpinned posters. Content is visible without
  JS (a `<noscript>` override un-hides everything staged by motion).
- **Print.** `Cmd/Ctrl+P` (or the CV buttons) produces a clean black-on-white
  CV.

## Deploy

Static export (`output: "export"`) emits `out/`. `amplify.yml` builds on AWS
Amplify with `npm run build`, so a production deploy is blocked until the
placeholder content is filled in.
