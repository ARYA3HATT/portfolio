# Interaction layer

Everything on the page that moves or responds, how it works, where it lives, and how to
change it safely. Design rules (colours, type, spacing) are in [`DESIGN.md`](../DESIGN.md);
the add-a-project workflow is in [`AGENTS.md`](../AGENTS.md).

**Ground rules every feature here follows**

1. **Progressive enhancement.** The server HTML is complete and fully visible. Motion is
   layered on top only after the app hydrates, and never hides anything already on screen.
2. **Reduced motion is respected.** With the OS "reduce motion" setting, every animation below
   is off and the page shows its final state.
3. **Accent only.** All light, glow and packets use `--accent` / `--accent-fg`. No new hues.
4. **Cheap by default.** Nothing animates off screen; listeners are passive and throttled to one
   write per frame; no animation libraries (framer-motion was removed).

| # | Feature | Files | Runs when | Off when |
|---|---|---|---|---|
| 1 | Hero name reveal | `Hero.tsx`, `.name-line` in `globals.css` | page load | reduced motion |
| 2 | Count-up metrics | `ui/CountUp.tsx`, `lib/metric.ts` | first time a metric is 60% visible | reduced motion, non-plain values |
| 3 | Pointer light | `ui/PointerLight.tsx`, "Pointer light" in `globals.css` | mouse over a `.card` / `[data-light]` | touch devices |
| 4 | Living visuals | `ui/Constellation.tsx`, `ui/FlowController.tsx`, "Living visuals" in `globals.css` | draw-in on reveal; flow while hovered + on screen | reduced motion, no JS |
| 5 | Footer wordmark | `layout/Footer.tsx`, "Footer wordmark" in `globals.css` | always (light: mouse only) | — |
| — | Scroll reveal | `ui/Reveal.tsx`, "Scroll reveal" in `globals.css` | first time content scrolls in | reduced motion, no JS |

---

## 1. Hero name reveal

Each line of the name is its own clipping window (`.name-line { overflow: hidden }`); the word
inside slides up from `translateY(110%)`. Lines are staggered by `--i` (90 ms apart).

- `padding-bottom: 0.12em; margin-bottom: -0.12em` on `.name-line` stops descenders
  (y, j, p) being clipped without changing line spacing. Keep both if you touch it.
- The `<h1>` has `aria-label={meta.name}` so screen readers hear one clean name.
- Size: `clamp(40px, 11.5vw, 96px)`. 96px is the cap that keeps name, role, buttons and the
  whole results strip inside a 1440×900 first screen.

## 2. Count-up metrics

`<CountUp value="68.57%" />` counts from zero to the value over 1.4 s (ease-out-expo) the first
time it is 60% visible. Used in the hero results strip (staggered via `delay`) and on featured
project Results.

**What animates (`parseMetric` in `lib/metric.ts`)** — a plain number with an optional
non-numeric unit: `68.57%`, `0.8113`, `98%`, `200K` (suffix `K`). Decimals are preserved
(`0.8113` counts with 4 decimals).

**What stays static, on purpose**

- Two numbers: `0.69→0.81` — there's nothing honest to count.
- Labelled statistics: `p=0.0023` — counting a p-value *up* misrepresents it.

Both are fine to use; they simply render as-is.

**Accessibility / layout**: the animating digits are `aria-hidden`; a `sr-only` copy carries the
real value. The element's final width is reserved before counting, so neighbours never shift.

## 3. Pointer light

`PointerLight` (mounted once in `layout.tsx`) listens to `pointermove` on the document
(passive, one write per animation frame) and writes the cursor position into the hovered
surface as `--lx` / `--ly`.

- **Lit surfaces:** every `.card`, plus anything with a `data-light` attribute (the footer
  wordmark).
- **`.card::before`** — the accent ring, drawn exactly over the card's 1 px border
  (`inset: -1px`, padding-box mask), brightest under the cursor.
- **`.card::after`** — a faint wash beneath the content (`z-index: -1` inside
  `isolation: isolate`).
- **Rule: cards must not use `overflow: hidden`**, or the ring is clipped away. If a card
  needs to clip a decorative child, wrap that child in
  `<div className="absolute inset-0 overflow-hidden rounded-[inherit]">` (see `Work.tsx`,
  `Contact.tsx`).
- Mouse/trackpad only (`(hover: hover) and (pointer: fine)`); never attached on touch.

## 4. Living visuals (`Constellation`)

Each project's node network is generated from its `visualType` and seeded from its `id`, so it is
identical on every render. It has three layers:

### 4a. Draw-in

When the surrounding `<Reveal>` gets `data-in`, edges trace themselves (each edge path has
`pathLength={1}`; `stroke-dashoffset` animates 1 → 0 over 1.8 s) and nodes pop in from left to
right (`--d` = node x ÷ width drives `transition-delay`). This only happens for visuals that
start off screen (Reveal marks them `data-pending`). A visual that starts on screen (the hero) uses
the class `.cst-intro`, which plays the same draw-in once as a CSS animation on page load.

### 4b. Flow — packets that follow the real architecture

Every variant defines **routes**: ordered node paths that packets travel. Each packet (soft halo +
bright core) moves with SVG `<animateMotion>`, fades in and out at its ends, and rests between
loops; routes are staggered so the visual never pulses in sync. A variant with a single route
(e.g. `series-line`) gets a second packet half a loop behind, so the line is never empty. The route itself is drawn as a
brighter overlay while flowing.

| `visualType` | What the flow shows | Use for |
|---|---|---|
| `retrieval-graph` | Retrieved chunks → parent retriever → answer, from all three retrievers | RAG / retrieval / search systems |
| `pipeline-flow` | Both parallel branches left → right, plus a critic loop back into the pipeline | Multi-stage / multi-agent / orchestration pipelines |
| `scatter-outliers` | A detector scan line sweeps the field; each outlier flashes as it's passed | Anomaly / fraud / outlier detection |
| `series-line` | A packet traces the time series | Forecasting, markets, time-series analysis |
| `decision-tree` | Two adaptive paths from root through splits to a final estimate | Adaptive testing, decision trees, recommendation logic |
| `generic` | Seeded walks through a random cluster (rightward bias) | Everything else — always safe |

Compact cards always use `generic`. The hero and contact backdrops use the internal `hero`
variant.

**Who plays what — `FlowController`** (mounted once in `layout.tsx`):

- All SVG timelines start **paused**. A visual plays only when it is ≥ 30% on screen **and**:
  - `data-flow="hover"` (project cards): its card (`.group`) is hovered. On touch devices,
    which have no hover, it plays while on screen.
  - `data-flow="always"` (hero, contact): no extra condition.
- A playing visual gets the class `cst-flowing`, which fades in packets and routes.
- Under reduced motion the controller does nothing: everything stays static.

**Gotcha:** never set CSS `opacity` on an element that SMIL animates (the packet `<g>`, the
anomaly `.cst-hit` rings). CSS beats SVG presentation attributes and the animation would
silently freeze. Give such elements their starting value as an attribute (`opacity={0}`).

### 4c. Pulse

Hub rings (`.cst-ring`) breathe while the card is hovered, or permanently inside `.cst-live`
(hero, contact). CSS only; off under reduced motion.

### Adding a new `visualType` (only when asked)

1. Add the name to `VisualType` in `src/data/index.ts`.
2. Add a `case` in `build()` in `Constellation.tsx` that creates `node(...)`s, `edge(...)`s,
   and pushes at least one route (array of node indices) into `routes`. Coordinates are in a
   400×185 viewBox; keep content inside x 30–370, y 15–170.
3. Add a row to the table above and to the `visualType` guide in `AGENTS.md`.
4. Check it in the browser: draw-in, hover flow, and a phone-width screenshot.

## 5. Footer wordmark

The name set edge to edge under the footer and cropped at `0.72em` by the page bottom. It is
decorative (`aria-hidden`); the real name is in the © line.

- Size = container inner width ÷ 12.8, because "Priyanshu Bajpai" in Syne 800 at this tracking is
  about 12.6 em wide. If `meta.name` changes, re-measure and update the divisor in
  `globals.css`; the text must not exceed the container (no horizontal scroll).
- Lit by the cursor through `data-light` (feature 3).
- Not wrapped in `<Reveal>`: it should simply be there when you reach the bottom. (Reveal triggers
  when 10% of an element is visible, so short blocks at the very end of the page are safe too; an
  older pixel-margin version could leave them hidden forever.)

## Scroll reveal (supporting)

`<Reveal>` fades content up 24 px once when it enters view. It uses one IntersectionObserver
shared by the whole page (threshold 10%) plus CSS, and no animation library.

- Server HTML: everything visible.
- After hydration, each Reveal checks whether it is already on screen. If so, it is left as is.
  If not, it gets `data-pending` (hidden, see "Scroll reveal" in `globals.css`) and fades up
  the first time 10% of it scrolls into view.
- Under reduced motion, `data-pending` has no visual effect.

The head script still adds `<html class="js">`, but only for JS-dependent presentation (the
clamped "Read more" text). It removes the class again if the app hasn't hydrated within 3 s, so
no-JS visitors get the full text with no dead buttons.

---

## Testing checklist (after touching anything here)

- `npm run check` — types, lint and production build (the build also runs the content guardrails in
  `src/data/validate.ts`).
- Desktop: the hero name rises in and the numbers count up; hover each featured card and watch
  its flow match the table above; the card edge lights under the cursor; scroll to the bottom
  and hover the wordmark.
- Phone width: no sideways scroll; visuals flow when on screen; no hover-only content is needed
  to understand the page.
- macOS *System Settings → Accessibility → Display → Reduce motion*: nothing moves, everything
  is visible and final.

## Dev-server note

In this project, `next dev` (Turbopack) sometimes stops picking up edits to `globals.css` while
component edits keep hot-reloading. If a CSS change doesn't show up, restart the dev server
(`Ctrl-C`, then `rm -rf .next/dev && npm run dev`). Production builds are not affected.
