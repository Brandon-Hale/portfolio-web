# Project rules

Personal portfolio and CV site for Brandon Hale. Software engineer, Perth WA.

## Source of truth

The design is a neo-brutalist system: paper ground, ink borders, hard offset
shadows, one cyan accent, uppercase Inter display type and JetBrains Mono
labels. It is specified in
`docs/superpowers/specs/2026-07-23-neo-brutalist-cv-redesign-design.md`.

Design tokens live in `app/globals.css` under `:root`. **Read that file before
writing any component.** Every colour, border weight, shadow offset, type size
and easing curve is already decided there. Compose them; do not invent new ones.

If a value is not in `globals.css` and not in the spec, ask before inventing it.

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
- **Print stylesheet is a feature, not an afterthought.** `Ctrl+P` produces a
  clean black-on-white CV. It is the only CV artefact, so it must stay accurate.
- **Brandon's mobile number appears nowhere** — not on screen, not in print,
  not in metadata. Email, GitHub and LinkedIn only.
- **Keyboard focus is always visible.** 3px cyan outline, 3px offset.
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
- Server components by default. `"use client"` only where Motion or
  `window.print()` requires it.
- Tailwind for layout and spacing. CSS custom properties for the design tokens.
- Component-level styling goes in the `@layer components` block in
  `app/globals.css`, using BEM-ish class names, not inline styles.
- Meaningful names, minimal comments, no dead code.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm test` | Vitest — content model and date formatting |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run check:content` | Fails while placeholder copy survives |
| `npm run build` | Static export. Runs `check:content` first. |

Set `ALLOW_PLACEHOLDER_CONTENT=true` to build for local preview while content
gaps remain.

## Outstanding content

`profile.about` is still an unfilled placeholder. It is Brandon's to write and
must not be auto-generated from the resume summary — that is positioning copy
and reads like a cover letter.
