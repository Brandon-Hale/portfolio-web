# Project rules

Personal portfolio and CV site for Brandon Hale. Software engineer, Perth WA.

## Source of truth

`reference/index.html` is the approved design. It is a working single-file
prototype. **Read it before writing any component.** Every colour, type size,
easing curve and animation timing is already decided in there. Port it, do not
redesign it.

If a value is not in the prototype, it is in `docs/BRIEF.md`. If it is in
neither, ask before inventing one.

## Non-negotiables

- **Content is data.** No copy hardcoded in JSX. Everything comes from typed
  objects in `content/`.
- **Progressive enhancement.** Content is visible without JS. Elements are only
  staged hidden after Motion has successfully loaded. A failed animation library
  must never produce a blank page.
- **`prefers-reduced-motion` is respected everywhere.** Reduced motion means no
  transforms, no scroll scrubbing, no marquee, and sticky posters unpin.
- **Print stylesheet is a feature, not an afterthought.** `Cmd+P` produces a
  clean black-on-white CV. It is the only CV artefact, so it must stay accurate.
- **Keyboard focus is always visible.** 3px flare outline, 3px offset.
- **Australian English** in all copy.

## Anti-goals

Do not drift the design back toward safe. Specifically, do not:

- Replace the full-bleed colour slabs with white cards on a grey background
- Reduce the display type scale
- Swap the sticky-stacking experience section for a plain list or a timeline
- Add gradients, glassmorphism, drop shadows, or rounded corners
- Add a hero illustration, blob, or 3D scene
- Introduce a fifth colour

The previous two iterations of this design were rejected for being bland. The
boldness is the point.

## Style

- TypeScript strict. No `any`.
- Server components by default. `"use client"` only where Motion or state
  requires it.
- Tailwind for layout and spacing. CSS custom properties for the design tokens,
  because the band colour system depends on cascading variable overrides.
- Meaningful names, minimal comments, no dead code.
