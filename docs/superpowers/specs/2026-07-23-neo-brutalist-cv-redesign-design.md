# Design: neo-brutalist CV redesign

**Date:** 2026-07-23
**Status:** approved, pending implementation plan

## 1. Goal

Replace the site's entire design layer with a neo-brutalist system modelled on
[karolbinkow.ski](https://karolbinkow.ski/), repointed from that site's
consulting pitch to a hiring-oriented CV.

Primary audience: recruiters and hiring managers landing from LinkedIn or a job
application. Success is that they can scan the experience, believe the
credibility, and email Brandon.

This supersedes the previous design entirely. `reference/index.html` and the
ice/ink/blue/flare band system are retired.

## 2. What changes

### Survives untouched

`content/` in full. The `Rich` / `Segment` / `todo()` content model,
`collectTodos`, and the data files are independent of visual design and remain
the single source of copy. No copy string may appear in a `.tsx` file outside
`content/`.

### Removed

- `reference/index.html`
- `app/globals.css` (rewritten from scratch)
- `app/_fonts/Archivo-Black.woff`
- `lib/motion.ts`
- `components/`: `Band.tsx`, `Hud.tsx`, `SectionHead.tsx`, `Tags.tsx`, `Mark.tsx`
- `components/sections/`: all eight files
- `content/life.ts` becomes unused. Leave the file in place; do not delete.

### Rewritten

- `CLAUDE.md`. Its current design rules and anti-goals describe the retired
  design and forbid this one. Replace them with rules describing the system
  below. The non-negotiables (content is data, progressive enhancement,
  reduced motion, print stylesheet, visible focus, Australian English) and the
  style rules (TypeScript strict, server components by default, Tailwind for
  layout, CSS custom properties for tokens) carry over unchanged.

### Fixed in passing

`hasTodo` in `content/types.ts` returns `true` for any non-string segment, so a
value containing only `strong()` or `accent()` runs falsely reports an unfilled
gap. It must test for the `todo` key specifically.

## 3. Design tokens

Values taken from the reference site's compiled stylesheets. They live in
`app/globals.css` as `:root` custom properties.

```css
--color-ink:        #0a0a0a;
--color-ink-2:      #383838;
--color-ink-3:      #565656;
--color-paper:      #fff;
--color-paper-2:    #f3f3ee;
--color-cyan:       #00b8d4;
--color-cyan-pale:  #d7f5fb;
--color-cyan-press: #00a0b8;

--border-w:     2px;
--shadow:       4px 4px 0 0 var(--color-ink);
--shadow-lg:    6px 6px 0 0 var(--color-ink);
--shadow-press: 2px 2px 0 0 var(--color-ink);

--gutter:        clamp(20px, 5vw, 56px);
--container-max: 1200px;
--nav-h:         68px;
--measure:       68ch;

--space-1: .25rem;  --space-2: .5rem;   --space-3: .75rem;  --space-4: 1rem;
--space-5: 1.5rem;  --space-6: 2rem;    --space-7: 3rem;    --space-8: 4rem;
--space-9: 6rem;    --space-10: 8rem;

--dur-fast: 90ms;  --dur-base: 150ms;  --dur-reveal: 380ms;
--ease-out: cubic-bezier(.2, .7, .2, 1);
--stagger:  70ms;
```

The hard offset shadow is the signature of the system. It is not a soft drop
shadow and must never be given a blur radius or a colour other than ink.

### Type

Inter (display and body) and JetBrains Mono (labels and values), both via
`next/font/google`, self-hosted. Display type is uppercase, weight 800.

| Role | Size | Notes |
|---|---|---|
| Display | `clamp(2.75rem, 7vw, 5.5rem)` | 800, `-.02em`, `lh .98`, uppercase |
| H1 | `clamp(2.25rem, 5vw, 3.75rem)` | 800, `-.02em`, `lh 1` |
| H2 | `clamp(1.75rem, 3.4vw, 2.6rem)` | 800, `-.015em`, `lh 1.05` |
| H3 | `clamp(1.375rem, 2.4vw, 1.85rem)` | 800, `lh 1.1` |
| H4 | `clamp(1.125rem, 1.8vw, 1.3rem)` | 700, `.01em`, `lh 1.2` |
| Lead | `clamp(1.125rem, 1.6vw, 1.3rem)` | ink-2, `lh 1.5` |
| Body | `1.0625rem` | `lh 1.6` |
| Body small | `.9375rem` | `lh 1.5` |
| Caption | `.8125rem` | 500, ink-2 |
| Eyebrow | `.75rem` | mono, 600, `.08em`, uppercase |
| Metric | display font | 800, `-.02em`, `tabular-nums`, `lh .92` |

## 4. Components

Each does one thing and is composed by the sections.

| Component | Responsibility | Client? |
|---|---|---|
| `Panel` | Bordered, hard-shadowed box. Optional `lift` prop for the `translate(-4px,-4px)` + `--shadow-lg` hover. Every card in the site is one of these. | no |
| `Eyebrow` | Mono label preceded by the cyan bordered square. | no |
| `Button` | `primary` (cyan fill) or `secondary` (paper fill). Hard shadow, press state at `--shadow-press`. | no |
| `SpecTable` | Mono key/value rows under a cyan header bar. | no |
| `Tag` | Bordered mono chip. | no |
| `Bullet` | List item with the 8px cyan bordered square marker. | no |
| `Marquee` | Ticker track on ink ground, cyan diamond separators, 42s linear loop, pauses on hover. | yes |
| `RichText` | Renders `Rich` values including `todo` markers. Kept, restyled. | no |
| `Reveal` | `whileInView` fade and lift wrapper. | yes |

Sections read tokens and `currentColor`. No component below the token layer
hardcodes a colour.

## 5. Page structure

Sections are separated by a full-width 2px ink rule
(`.section + .section { border-top: var(--border-w) solid var(--color-ink) }`).
Order is fixed.

1. **Nav** — sticky, 68px. Name left; section links and a `CV ↓` button right.
2. **Hero** — eyebrow, display headline with the cyan slab behind its final
   line, lede naming RAC and Mockingbird, `Download CV ↓` and `See the work ↓`
   buttons. `SpecTable` to the right, stacking below the copy under 768px.
   Spec rows: Based, Role, Focus, Stack. No Status row.
3. **Ticker** — full-bleed ink strip of the stack.
4. **Proof** — four bordered stat cells.
5. **Experience** — poster cards, one per role.
6. **Projects** — `Panel` grid.
7. **Skills** — grouped cells, one per skill group.
8. **Education + certifications** — panels; certifications render verify links
   where a URL is present.
9. **Volunteer** — two compact panels.
10. **About** — one short paragraph in Brandon's voice, constrained to
    `--measure`.
11. **Contact** — email, GitHub, LinkedIn.

### Experience cards

One `Panel` per role. Header: uppercase org name (H3) with mono job title
beneath, and mono date range plus location right-aligned; a 2px ink rule under
the header. Body: bullets with cyan square markers. Footer: tag chips.

Roles carrying `own: true` — Mockingbird — get a mono `OWN VENTURE` marker in
the header. Intellect Systems held two successive titles; it renders as a
single card with two titled bullet groups rather than two cards.

Order:

| Org | Title | Dates |
|---|---|---|
| Mockingbird | Technical Co-Founder | Mar 2026 — Present |
| RAC | Associate Software Engineer, Digital Experience | Apr 2026 — Present |
| Australian Institute of Management | Full Stack Software Engineer | Jul 2024 — Apr 2026 |
| Thales | Student Software Engineer | Feb 2024 — Nov 2024 |
| Intellect Systems | Software Engineer Undergraduate; Software Engineer Intern | Nov 2023 — Jul 2024 |

Mockingbird leads Experience rather than sitting under Projects as it does on
the resume, because the founder role is the strongest current signal. It does
not also appear in Projects.

### Proof stats

Four cells, drawn from real figures in the resume:

| Value | Label |
|---|---|
| 1.3M+ | myRAC members served |
| 99.9% | uptime across 5+ enterprise apps |
| 80% | faster deployments via Azure DevOps CI/CD |
| 45% | faster queries after SQL Server redesign |

### Projects

Mockingbird having moved to Experience, this section holds Modern Dev Portfolio
(React, Vite, Tailwind, Framer Motion) and AI Survey Insights Platform (C#,
ASP.NET Core, Azure OpenAI, Azure AI Search, SQL Server, TypeScript).

### Contact

Email `b_hale@outlook.com.au`, GitHub `Brandon-Hale`, LinkedIn `brandon-hale-`.
The mobile number is deliberately excluded from both the screen page and the
print stylesheet, to avoid publishing it to scrapers.

## 6. Content model changes

`content/types.ts` needs extending for content the current types cannot hold:

- `Education` gains `start`, `end`, `concentrations`, `cwa`, `coursework`.
- `Role` gains support for multiple titled stints at one organisation.
- `Project` gains `role` and a date range.
- A new `Volunteer` interface: `org`, `role`, `location`, `whenLabel`,
  `bullets`.
- New data file `content/volunteer.ts`.
- New data file `content/proof.ts` for the stat cells.

All data files are reseeded from the resume text supplied on 2026-07-23.

## 7. Behaviour

### Motion

Materially lighter than the retired design. Reveal on enter (fade plus 12px
lift, `--dur-reveal`, `--ease-out`, staggered `--stagger`, once only), hard
shadow hover transforms on panels and buttons, and the marquee. No scroll
scrubbing, no sticky stacking, no scroll-velocity coupling.

Hover and press states are CSS. Only the reveals and the marquee use Motion.

### Progressive enhancement

Content renders in full without JavaScript. Elements are staged hidden only
after Motion has loaded. A failed animation library must never blank the page.

### Reduced motion

Under `prefers-reduced-motion: reduce`: marquee static, no transforms, reveals
resolve immediately to their final state. Implemented as an early return on
`useReducedMotion()` that renders the plain element.

### Print

`Cmd+P` produces a clean black-on-white CV. It is the only CV artefact, so it
must stay accurate.

- All tokens overridden to black on white
- Borders to hairlines; shadows and cyan fills removed
- Hidden: nav, ticker, buttons, links, the cyan slab fill
- All reveal states forced to `opacity: 1`, no transforms
- `break-inside: avoid` on every panel, experience card and project card
- Body 10.5pt / 1.38

### Accessibility

- One `h1` (the hero headline), `h2` per section, `h3` per entry
- `<section>` per band with `aria-labelledby` pointing at its heading
- Ticker is decorative: `aria-hidden="true"`. The skills section carries the
  real content.
- Focus: 3px cyan outline at 3px offset on every interactive element
- **Contrast:** `#00b8d4` fails WCAG AA for small text on white. It is used only
  as a background behind ink type, and for large or decorative elements. It is
  never a text colour on paper.

### Metadata

OG image regenerated in the new system: name in Inter 800 uppercase on paper,
role and location in mono beneath, cyan slab accent. `Person` JSON-LD, sitemap
and robots carry over unchanged.

## 8. Definition of done

- [ ] Renders correctly at 390px, 768px, 1440px and 2560px
- [ ] No copy string in any `.tsx` outside `content/`
- [ ] JS disabled: full page readable, nothing invisible
- [ ] `prefers-reduced-motion: reduce`: no transforms, marquee static
- [ ] Print preview produces a clean CV with no phone number
- [ ] Lighthouse: 100 accessibility, 95+ performance
- [ ] No CLS from font loading
- [ ] `tsc --noEmit` and `eslint` both clean
- [ ] Build fails if placeholder content survives
- [ ] `CLAUDE.md` describes this design, not the retired one

## 9. Outstanding

One content gap remains: the **About paragraph** in Brandon's own voice. The
resume summary is positioning copy, not personal copy, and reads as
cover-letter language. This paragraph is Brandon's to write; a draft may be
offered from the summary as a starting point, but it must not ship
unreviewed.

Optional and non-blocking: logo SVGs in `public/logos/`, portrait at
`public/me.jpg`.
