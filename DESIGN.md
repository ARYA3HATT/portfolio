# Design system

How this portfolio looks and why. The source of truth is the code — tokens live in
`src/app/globals.css`, content in `src/data/index.ts`. If this file and the code
disagree, fix whichever one is wrong in the same change.

## 1. Principles

1. **Work first.** A recruiter should reach a project with a measured result within one scroll.
   Page order is Hero → Work → About → Skills → Contact.
2. **Readable before decorative.** Every text colour passes WCAG AA (4.5:1) in both themes.
   Body copy is a proportional sans, left-aligned. Monospace is for labels, metrics and chips only.
3. **One accent.** Blue (`--accent`) is the only hue. No purple, pink or green.
4. **Quiet motion.** Motion confirms an action or reveals content once. Nothing loops in the
   reading path, and everything stops under `prefers-reduced-motion`.
5. **Same site on every device.** No "if mobile, hide it" logic. Layouts reflow; effects are cheap
   enough to keep.

## 2. Tokens (`src/app/globals.css`)

Light theme only swaps these values. Components never contain theme-specific overrides.
Contrast ratios are against `--bg`.

| Token | Dark | Light | Use | Contrast (dark / light) |
| --- | --- | --- | --- | --- |
| `--bg` | `#07080b` | `#f6f7fa` | Page background | — |
| `--card` | `#0f1117` | `#ffffff` | Command menu / opaque panels | — |
| `--surface` | white 2.5% | white 70% | Card fill | — |
| `--border` | `#1c1f27` | `#dfe3ec` | Hairlines, card borders | — |
| `--border-strong` | `#2c303c` | `#c6ccda` | Ghost buttons, hover borders | — |
| `--fg` | `#eef0f6` | `#0d1020` | Headings, emphasis | 17.6 / 17.6 |
| `--fg-2` | `#b9bdc9` | `#343a4f` | Body copy | 10.7 / 10.5 |
| `--muted` | `#9a9fad` | `#4c5368` | Secondary copy, taglines | 7.6 / 7.1 |
| `--subtle` | `#80869a` | `#5a6177` | Labels, eyebrows, placeholders | 5.5 / 5.8 |
| `--accent` | `#4466ff` | `#2952e3` | Fills, lines, focus ring — **not small text** | 4.4 / 5.8 |
| `--accent-fg` | `#8fa2ff` | `#2448c9` | Accent-coloured text | 8.4 / 6.9 |
| `--on-accent` | `#ffffff` | `#ffffff` | Text on accent fills | 4.6 / 6.2 |

Tailwind exposes these as `bg-bg`, `text-fg`, `text-fg-2`, `text-muted`, `text-subtle`,
`border-border`, `bg-accent`, `text-accent-fg`, etc. (see `@theme inline`).

**Adding a colour:** check it with a contrast calculator first. Text needs ≥ 4.5:1 on both
`--bg` and `--card` in both themes; non-text UI needs ≥ 3:1.

## 3. Typography

Fonts are self-hosted with `next/font` (no requests to Google at runtime).

| Role | Font | Size | Weight | Notes |
| --- | --- | --- | --- | --- |
| Hero name | Syne | `clamp(40px, 11.5vw, 136px)` | 800 | `leading-[0.88]`, `-0.045em` |
| Section title (`.section-title`) | Syne | `clamp(36px, 5vw, 60px)` | 800 | Trailing words in `<em>` render in `--muted` |
| Project title | Syne | 26 → 30px | 700 | |
| Metric value | Syne | 34 → 48px | 700 | |
| Body | DM Sans | 15.5–18px | 400 | `leading` 1.65–1.75, max ~65ch |
| Eyebrow (`.eyebrow`) | DM Mono | 12px | 500 | Uppercase, `0.16em` |
| Label (`.label`) | DM Mono | 11px | 500 | Uppercase, `0.14em` |
| Chip (`.chip`) | DM Mono | 12px | 400 | |

Section eyebrows are numbered in page order: `01 — Selected work`, `02 — About`,
`03 — Skills`, `04 — Contact`.

## 4. Components (`@layer components`)

- **`.card`** — the only surface. Hairline border, faint fill, accent light pooled top-left,
  20px radius. No blur, no drop shadows, no masks that fade an edge away.
- **`.btn` + `.btn-primary` / `.btn-ghost` / `.btn-sm`** — pill buttons, 44px tall (36px for `-sm`).
  One primary button per view.
- **`.link-arrow`** — underlined text link with an arrow; min 32px tall for touch.
- **`.chip`** — tech/skill tag. Shows a brand logo only when one exists in `src/lib/techIcons.ts`;
  otherwise text only. Never a placeholder glyph.
- **`.status`** — small static accent dot + mono text. Does not pulse.
- **`Constellation`** — decorative SVG node network, one layout per project `visualType`, seeded
  from the project id. Server-rendered, `aria-hidden`. Hub rings pulse only while the card is
  hovered (`.group:hover`) or inside a `.cst-live` container, and never with reduced motion.

## 5. Motion

- Easing everywhere: `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`).
- **Hero:** elements rise in once on load, 80ms stagger (`.rise`, `--i`).
- **Sections:** `Reveal` fades content up 24px once when it enters the viewport (IntersectionObserver
  + CSS, no animation library). Progressive enhancement: content is visible in the server HTML and
  only hidden-until-revealed when `<html class="js">` is set by the head script; if the app hasn't
  hydrated within 3s the class is removed so nothing stays invisible.
- **Ambient:** two blurred accent orbs drift over 40–48s.
- **Scroll progress:** 2px accent bar driven by CSS `animation-timeline: scroll()`; hidden where
  unsupported.
- CSS `prefers-reduced-motion` guards turn all of the above off for visitors who ask for less motion.

Not allowed: custom cursors, particle canvases, typewriter text, marquees, shimmer text,
scroll-jacking, parallax, anything that loops in the reading path.

## 6. Accessibility contract

- Skip link → `#main`. Landmarks: `header > nav`, `main`, `footer`; each section is a region
  labelled by its `h2`.
- Heading order: one `h1` (name) → section `h2` → project `h3` → compact project `h4`.
- Every icon-only button has an `aria-label`; external links announce "(opens in a new tab)".
- Command menu (`⌘K` / `/`): `role="dialog"` + `aria-modal`, combobox/listbox with
  `aria-activedescendant`, focus trapped while open and restored on close, Escape closes.
- Mobile menu: `aria-expanded` / `aria-controls`, Escape closes, 44px trigger.
- Theme: stored in `localStorage`, otherwise follows the OS live. The `<html data-theme>`
  attribute is the single source of truth (`src/lib/theme.ts`).

## 7. Content rules

- All copy lives in `src/data/index.ts`. Components never hard-code names, emails or links.
- Every number shown anywhere (cards, hero strip, OG image) must be a verified result that exists
  in `projects[].results`. The hero `highlights` copy values from there exactly.
- Featured (`tier: "flagship"`) cards always show a payoff: `results` if the project has them,
  otherwise `coreIdea`. Use one, never both.
