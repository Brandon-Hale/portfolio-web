# brandonhale.dev

Personal portfolio and CV site for Brandon Hale — software engineer, Perth WA.

Next.js 16 (App Router, static export) + TypeScript strict, hand-written CSS
driven by custom properties for the design tokens, and `motion` for animation.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build + static export to `out/` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm test` | Vitest |

## Content model

All copy lives in `content/` as typed objects — nothing editorial is hardcoded
in JSX. Types are in `content/types.ts`. A field that may contain an unfilled
gap is a `Rich` value: a finished string, or a list of segments where a
`{ todo }` segment is a placeholder rendered as a visible marker. `{ strong }`
and `{ accent }` segments carry emphasis.

Data files: `profile.ts`, `roles.ts`, `projects.ts`, `education.ts` (also
certifications), `skills.ts`, `proof.ts`, `volunteer.ts`, `marquee.ts`,
`site.ts`.

`profile.about` is still an unfilled `todo()` gap and renders as a visible
marker on the page. Nothing fails the build over it, so check the page before
deploying.

## Design system

- **Tokens** live in `app/globals.css` as `:root` custom properties — colours,
  border weights, hard shadow offsets, type scale, easing. Compose them rather
  than inventing new values.
- **Component styling** goes in the `@layer components` block of the same file,
  using BEM-ish class names. Tailwind supplies its preflight reset and nothing
  else — there are no utility classes in the markup.
- **Motion** respects `prefers-reduced-motion` everywhere: no transforms, no
  marquee. Content is visible without JS — elements are only staged hidden once
  Motion has loaded.
- **No CV artefact.** No download, no print stylesheet, no PDF. The page itself
  is the CV, and contact is the only call to action.

## Deploy

Static export (`output: "export"`) emits `out/`. Serve that directory from any
static host.
