# Design Specification (DESIGN.md)

This document serves as the authoritative, precise design specification for the portfolio. It documents the exact visual variables, CSS classes, typography rules, layout dimensions, and animation behaviors currently verified in the codebase. All future changes, sections, or additions must follow this specification exactly with zero deviations.

---

## 1. Principles
* **Single Accent Color**: The portfolio uses one accent color (`--accent` / `#4466ff` in dark theme). All brand logos, highlights, and visual shapes must conform strictly to this accent or default system colors. The project visual system (§7.B) is palette-locked to this accent and its white-mix/text tonal range only, maintaining complete color consistency. Never use brand-colored vendor logos.
* **Quiet Over Loud**: When choosing between multiple design routes, always implement the cleaner, quieter, and more restrained visual layout.
* **Story-Driven Hierarchy**: Prefer visual elements that emphasize the candidate's engineering capabilities and technical results over purely decorative assets.
* **Unified Glass Surfaces**: Every component section, row, and grid element must inherit the same frosted glass design language detailed in §6.
* **Restrained Primitives**: Reuse only the predefined fonts, custom animations, variables, and type styles. Never invent new visual primitives. If a design requirement seems to demand a new primitive, stop and request user alignment.

---

## 2. Do-Not-Touch / Preserve-Exactly (Hard Rules)
* **Typography Families**:
  * **Display Fonts**: `'Syne', sans-serif` (Google Fonts, preloaded in root layout). Standard weights: `400`, `600`, `700`, `800`.
  * **Body & System Fonts**: `'DM Mono', 'Courier New', monospace`. Standard weights: `300`, `400`, `500`.
* **Motion Easing Curve**: All transitions and layout translations must use the custom easing cubic-bezier:
  ```css
  transition-timing-function: cubic-bezier(.16, 1, .3, 1);
  ```
* **Background Architecture**:
  * Root rendering uses the `<Background />` component.
  * Combines three rotating atmospheric backdrop orbs (`.orb-1`, `.orb-2`, `.orb-3`) and a HTML5 Canvas connection net ([ParticleBackground.tsx](src/components/ui/ParticleBackground.tsx)).
* **Custom Cursor**: Managed by [Cursor.tsx](src/components/ui/Cursor.tsx). Implements a dot (`#cur-dot`) and smooth following ring (`#cur-ring`) using frame-relative tracking with a smoothing lag coefficient of `0.12`, expanding dynamically over interactive targets (`a`, `button`, `.hover-big`).
* **Visual Restrictions**: Do not change durations of animations, add custom shadows, or place hard borders/outlines on glass cards.

---

## 3. Design Tokens

The following custom variables are defined in [globals.css](src/app/globals.css) under root `:root` (dark theme default) and `[data-theme="light"]` overrides:

| CSS Variable Name | Dark Theme Value | Light Theme Value | Intended Design Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#080808` | `#f0f2f7` | Primary background color |
| `--bg2` | `#0d0d0d` | `#e8ebf2` | Secondary panel backgrounds |
| `--bg3` | `#111111` | `#dde1ec` | Auxiliary system containers / tag backgrounds |
| `--border` | `#1c1c1c` | `#c8cfe0` | Standard border separator lines |
| `--borderl` | `#2a2a2a` | `#b0bbd4` | Highlight border lines / light reflection elements |
| `--text` | `#f0f0f0` | `#0d0f1a` | High-contrast copy (titles, main headlines) |
| `--text2` | `#aaaaaa` | `#2a3050` | Medium-contrast copy (body paragraph text) |
| `--muted` | `#666666` | `#4a5278` | Subdued visual details (taglines, stack lists) |
| `--dim` | `#333333` | `#8892b0` | Low-contrast text (section numbers, block titles) |
| `--accent` | `#4466ff` | `#2952e3` | Accent highlights / radial lights |
| `--card` | `#0d0d0d` | `#ffffff` | Base surface fill for compact layout units |
| `--cardh` | `#131313` | `#f4f6fb` | Card fill on hover states |

---

## 4. Typography System

| Text Role | Font Family | Font Size | Weight | Letter Spacing | Line Height | Color Token |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Name** | `Syne` | `clamp(48px, 7.5vw, 96px)` | `800` | `-0.05em` | `0.88` | Linear Shimmer (Dark) / Dark Blue (Light) |
| **Section Title** | `Syne` | `clamp(36px, 4.5vw, 60px)` | `800` | `-0.04em` | `0.92` | `var(--text)` (emphasized `em` is `var(--dim)`) |
| **Section Eyebrow** | `DM Mono` | `11px` | `400` | `.18em` | `1.7` | `var(--dim)` (uppercase) |
| **Body / Prose** | `DM Mono` | `14px` | `400` | `0` | `1.7` (default) / `2.0` (About) | `var(--text2)` |
| **Project Title** | `Syne` | `30px` | `700` | `-0.02em` | `1.1` | `var(--text)` |
| **Project Tagline** | `DM Mono` | `13px` | `400` | `0` | `1.4` | `var(--muted)` |
| **Block Labels** | `DM Mono` | `11px` | `500` | `.14em` | `1.7` | `var(--dim)` (uppercase) |
| **Results Metric** | `Syne` | `42px` | `700` | `-0.01em` | `1.0` | `var(--text)` |
| **Metric Sublabel** | `DM Mono` | `10px` | `500` | `.08em` | `1.7` | `var(--dim)` (uppercase) |
| **Chip Label** | `DM Mono` | `11px` | `400` | `0` | `1.0` | `var(--text2)` |

---

## 5. Motion System
* **Easing Curve**: `cubic-bezier(.16,1,.3,1)`
* **Entrance-on-Arrival Motion**:
  * **Trigger**: Framer Motion `whileInView` with `viewport: { once: true, margin: "-80px" }`.
  * **Parent Transition**: Opacity transitions `0 ➔ 1`, translating dynamically `40px` from the card identity anchor side (`x: -40px` for card-left rows; `x: 40px` for card-right rows). Duration: `0.8s`.
  * **Child Stagger**: Siblings (identity content and right-column blocks) trigger internal fades `opacity: 0 ➔ 1` and translations `y: 10px ➔ 0` with a stagger coefficient of `0.06s`.
* **Motion Restrictions**: Never implement manual pinning, scroll-scrubbed timelines, or parallax depth shifts.
* **Core CSS Keyframe Cycles**:
  * `shimmer` (6s ease-in-out infinite): Animates text fill gradient background-positions.
  * `pulse-dot` (2s infinite): Scales active state dot indicators `1.0 ➔ 1.4` and shifts opacity.
  * `blink` (.7s infinite): Typing line pipe block blinking toggle.
  * `scroll-line` (2s ease-in-out infinite): Scroll arrow breathing indicator opacity transition.
  * `rotate-ring` (4s linear infinite): Spins conic glowing border indicators.
  * `marquee` (32s linear infinite): Translates text lists horizontally.

---

## 6. The Glass Surface Recipe
Authoritative recipe for the lit frosted glass panel ([proto.css](src/app/proto/proto.css)):

1. **Backdrop Filter**: `blur(12px)` (includes `-webkit-backdrop-filter` fallback prefix).
2. **Surface Fill Gradient**: Continuous horizontal gradient (most opaque on the card side, fading to reading/content side):
   * **Dark Theme**: 
     `card-side: rgba(255,255,255,0.075)` ➔ `mid: rgba(255,255,255,0.045)` ➔ `content: rgba(255,255,255,0.022)`
   * **Light Theme**:
     `card-side: rgba(12,16,38,0.055)` ➔ `mid: rgba(12,16,38,0.03)` ➔ `content: rgba(12,16,38,0.015)`
3. **Atmospheric Radial Glow**: Accent light gradient pooled inside the glass layer, weighted to the upper card-side area. Row position shifts:
   * **Row 1**: `circle at 22% 28%` (opacity: `0.7`, color: `--accent` at `14%` mixed in `srgb`).
   * **Row 2**: `circle at 78% 25%` (mirrored to right card-side).
   * **Row 3**: `circle at 25% 22%` (card-side left offset).
4. **Rim Highlight**: Top border catch `inset 0 1px 0 0 rgba(255,255,255,0.06)` (Dark theme) or `inset 0 1px 0 0 rgba(255,255,255,0.5)` (Light theme). No standard borders.
5. **Tactile Grain Layer**: SVG `feTurbulence` fractal noise vector at `0.02` opacity stacked as a background layer.
6. **Mask Edge Feathering**: A `linear-gradient` mask applied ONLY to the content side (`to right` or `to left` relative to row orientation) fading out the far boundary.
7. **No Drop Shadows**: Bounded drop shadows are strictly prohibited.
8. **Hover Lift**: Triggers `translateY(-3px)`, increases fill layer opacity to `1.2`, and brightens radial glow opacity to `1.0` over `0.3s` with standard ease.

---

## 7. Component Specifications

### A. Flagship Project Row
* **Dimensions**: Centered max-width `1120px`, minimum height `460px`, internal padding `48px`, row gap spacing `120px`.
* **Alternation**: Row 1 = Left Card. Row 2 = Right Card. Row 3 = Left Card. Surfaces and masks mirror layout. Text blocks in the right column stay left-aligned (no mirrored text).
* **Left Identity Panel (40% width)**:
  * Upper half contains the Project Visual constellation system (§7.B) layered inside the glass surface.
  * bottom-anchored content group: Project Name ➔ Tagline ➔ Pulsing Status Pill ➔ Actions.
* **Right Story Panel (60% width)**:
  * *Overview Block*: Leads the column without label header. Font size `15px`, line-height `1.95`.
  * *Tech Stack Block*: uppercase label `TECH STACK` (11px, `var(--dim)`), followed by the monochrome icon chips array.
  * *Payoff Block*:
    * **Results Mode**: Title `RESULTS`, metric values `42px` in `Syne` with labels `10px` in `DM Mono` below.
    * **Core Idea Mode**: Title `CORE IDEA`, single sentence `17px` in `DM Mono` with a `2px` left border in `--accent` at `30%` opacity.

### B. Project Visual (Constellation)
* **Technique**: Crisp vector SVG node-networks rendered in a single reusable `ProjectConstellation` component.
* **Deterministic Seeding**: Hashes the project `id` and `visualType` using a custom folding hash algorithm:
  ```typescript
  const getHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  };
  ```
  This hash feeds a deterministic PRNG:
  ```typescript
  const createPrng = (seed: number) => {
    let state = seed;
    return () => {
      state = (state * 1664525 + 1013904223) % 4294967296;
      return state / 4294967296;
    };
  };
  ```
* **Palette**: Locked strictly to `--accent` primary blue (`#4466ff` in dark theme) and brighter blue/white-blue tones for hub/emphasis nodes using CSS color-mix: `color-mix(in srgb, var(--accent) 70%, var(--text))`. No other hues.
* **Visibility & Opacity Rules**:
  * Connections: Line stroke width `1.2px` and line stroke opacity `0.25 to 0.40`.
  * Standard nodes: Radius `1.5px to 2.5px`, node opacity `0.5 to 0.8`.
  * Hub/emphasis nodes: Radius `3.0px to 4.5px`, opacity `0.9`, filled with the white-blue color-mix tone. Includes a pulsing outer ring with animate attributes `r` cycles (`node.r + 2` to `node.r + 8`) and `opacity` cycles (`0.35` to `0.1` to `0.35`) over `3s` infinite linear timing.
  * Backdrop Glow: Soft ambient radial glow behind the cluster using an SVG `<radialGradient>` centered at `50% 50%` with stop points `stopColor="var(--accent)"` transitioning from `0.35` opacity to `0` opacity at `100%` radius, rendered as a background `<circle cx="200" cy="92" r="140" />`.
* **Placement**: Occupies the upper ~50% of the left identity panel (height `250px`, absolute positioned `top: -48px`, `left: -48px`, `right: -48px`), sitting inside the glass surface. The edges are feathered using an elliptical mask:
  ```css
  mask-image: radial-gradient(ellipse at 50% 30%, black 45%, transparent 95%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 30%, #000 45%, transparent 95%);
  ```
  It has a parent container opacity of `0.95` (Version 2) to render crisp visual assets, and mirrors layout on alternating (right-aligned) rows.
* **Arrangement Types**:
  * `retrieval-graph` (RAG-VAPT Agent): Consists of a main output node on the far right `(330, 92)` (emphasis) fed by 3 parent hubs on the middle-left `(130, 48)`, `(130, 92)`, `(130, 136)`. Each parent hub has a child cluster of 4 small nodes branching off to the left (angle spread `Math.PI - 0.7` to `Math.PI + 0.7` at radius `32` to `44`), with lines converging back to the hubs, which then converge to the output node.
  * `pipeline-flow` (Multi-Agent Pipeline): Chain of 7 hub nodes tracing sequential stages from left to right: `(50, 92)`, `(105, 92)`, a parallel split at `(160, 52)` and `(160, 132)`, rejoining at `(215, 92)`, `(270, 92)`, and `(335, 92)`. Includes sub-nodes branching off the split hubs and micro feedback loops connecting nodes to evoke structured orchestration.
  * `scatter-outliers` (Anomaly Detection): Dense cluster of 20 small nodes in the center `(180, 92)` with connection lines between close points (`dist < 42`), alongside 4 larger outlier nodes scattered far away at the corners `(60, 40)`, `(340, 50)`, `(75, 145)`, `(325, 140)` surrounded by a dotted highlight ring (`strokeDasharray="3,3"`).
  * `series-line` (Trader Sentiment): Ascending price/sentiment trace path of 12 sequential nodes: coordinates `(40, 140)`, `(68, 125)`, `(96, 135)`, `(124, 100)`, `(152, 115)`, `(180, 80)`, `(208, 95)`, `(236, 60)`, `(264, 75)`, `(292, 45)`, `(320, 55)`, `(348, 30)`. Traced sequentially with connection lines and backed by 3 vertical dashed grid-telemetry guide lines at `x = 124`, `208`, `292`.
  * `decision-tree` (Adaptive Diagnostic): Root node at `(50, 92)` branching into 2 level-2 hubs at `(120, 55)` and `(120, 129)`, further split-nesting into 4 level-3 nodes at `(190, 35)`, `(190, 75)`, `(190, 109)`, `(190, 149)`, branching to 8 leaf nodes on the right, which then converge to a final ability estimate node at `(340, 92)`.
  * `generic` (Fallback/Grid Cards): Standard seeded cluster of 22 nodes (close points linked if `dist < 85`) with no specific metaphor. Used by all grid cards.
* **Rejected Alternative Note**: During prototyping, an alternative colored approach using custom vector SVGs (original `ProjectVis` style) was evaluated and REJECTED in favor of the single-accent, environment-locked constellation system. This guarantees visual consistency and theme compliance.

### C. Monochrome Icon Chip
* **Dimensions**: Padding `6px 14px`, border-radius `14px`, border `1px solid var(--border)`.
* **Icon Spec**: Height/width `14px` monochrome path rendered in `var(--muted)` positioned left of name with `8px` gap.
* **Name Spec**: font size `11px`, family `DM Mono`, color `var(--text2)`.
* **Slug Mapping**: Brand SVGs are loaded from `simple-icons` package (e.g. `siPython`, `siLangchain`, `siLanggraph`, `siFastapi`, `siCelery`, `siRedis`, `siScikitlearn`, `siPandas`, `siDocker`, `siPytorch`).
* **Generic Fallback**: Unrecognized terms map to a solid geometric diamond path (`M12 3L3 12l9 9 9-9z`).
* **Non-Directional Connectors**: Thin lines (`height: 1px`, `width: 16px`, color `--accent` at `0.25` opacity) between chips. Connectors check layout boundaries dynamically using `ResizeObserver` top offsets; if a chip wraps, the connector before it is hidden (`visibility: "hidden"`) to prevent dangling lines.

### D. Grid Card
* **Dimensions**: Border-radius `20px`, padding `32px`, minimum height `200px`, 2-up grid column strip.
* **Surface Layout**: Shares the identical glass fill, rim, grain, and blur rules.
* **Content**: Minimal data nodes (Project Name ➔ One-line description ➔ Tech stack tags ➔ Code button (button styling pending restyle — see Button Component stub in §10)). No block labels, metrics, or core ideas. Equal heights.
* **Visual Zone**: Grid cards render the `generic` visualType constellation in their top zone using `ProjectConstellation` to maintain visual coherence.
  * *Dimensions & Scaling*: The visual zone has a height of `120px`, position `absolute`, stretching `top: 0`, `left: 0`, `right: 0` with overflow `hidden` and an opacity of `0.3`.
  * *Masking*: Feathered at the bottom using a linear mask:
    `mask-image: linear-gradient(to bottom, black 20%, transparent 100%)`
    `-webkit-mask-image: linear-gradient(to bottom, #000 20%, transparent 100%)`
    Card content is layered above it via `z-index: 5`.

---

## 8. Project Data Schema

The TypeScript interface contract for project datasets is defined as follows:

```typescript
export interface Project {
  id: string;                               // Unique slug
  name: string;                             // Display title
  tagline: string;                          // One-line hook shown under name
  tier: "flagship" | "grid";                 // Flagship = full-row; grid = compact card
  category: "genai" | "ml" | "data" | "cyber" | "fs"; // Target disciplines (genai is new)
  status: string[];                         // Pill indicator text(s)
  overview: string;                         // 2-3 sentence paragraph review
  stack: string[];                          // Array of technologies
  results?: { value: string; label: string }[]; // Array of metric pairings (RESULTS mode)
  coreIdea?: string;                        // Single summary sentence (CORE IDEA mode)
  repo: string;                             // Primary source repository URL
  paper?: string;                           // Optional secondary paper link
  visualType: "retrieval-graph" | "pipeline-flow" | "scatter-outliers" | "series-line" | "decision-tree" | "generic"; // Visual representation type
}
```

*Note: The old properties `num` and `featured` are retired. Array position in the file dictates visual ordering. tier dictates visual size.*

---

## 9. How To Add / Modify a Project
To configure or introduce a project:
1. **Commit Current State**: Run `git add -A && git commit -m "checkpoint before project modification"` to ensure rollback safety.
2. **Modify Dataset**: Open the project data file ([index.ts](src/data/index.ts)).
3. **Append/Update Object**: Add or update an object matching the schema in §8.
4. **Order Priorities**: Place stronger projects higher up in the array (array order dictates rendering sequence).
5. **Assign Tier**: Set `tier` to `"flagship"` for row view, or `"grid"` for card list grids.
6. **Define Payoff**: Add values for `results` OR `coreIdea`. Never define both.
7. **Input Stack**: Add technologies to the `stack` array. Brand SVG icons resolve automatically; custom items fallback to generic diamonds with no manual action.
8. **Set URLs**: Provide the `repo` path and optional `paper` path. Do not add mock "Demo" links that duplicate source paths.
9. **Build & Verify**: Compile and verify the project using `npx tsc --noEmit` and `npm run build`.

---

## 10. Section Layout Reference

* **Main Page Flow**: *Navigation ➔ Hero ➔ Projects ➔ About ➔ Skills ➔ Contact ➔ Footer*.
* **Hero**: Renders name shimmer, custom typing animations, action links, and scrolling hint vector.
* **Projects**: Renders visual rows (§7A) and grid cards (§7C).
* **About**:
  * **Visual Layout Spec**: *STATUS: not yet built*. To be specified in `DESIGN.md` when implemented, inheriting the glass surface (§6), tokens (§3), typography (§4), and motion (§5).
  * **Known Constraints**: Displays a single descriptive biography paragraph. The old tabular cards structure is completely retired.
* **Skills**:
  * **Visual Layout Spec**: *STATUS: not yet built*. To be specified in `DESIGN.md` when implemented, inheriting the glass surface (§6), tokens (§3), typography (§4), and motion (§5).
  * **Known Constraints**: 5 interactive tabs default-selecting the first option: `GenAI` ➔ `ML` ➔ `ML Engineering` ➔ `Data & Infra` ➔ `Cybersecurity`. Chips follow the monochrome icon chip specification (§7B). NOTE: The third tab is intentionally named 'ML Engineering' (framing these skills as shipping ML systems into production, which completes the 'AI/ML Engineer' identity). Do NOT rename it to 'Backend', 'Backend & Engineering', or similar — this framing is a deliberate positioning decision.
* **Contact**:
  * **Visual Layout Spec**: *STATUS: not yet built*. To be specified in `DESIGN.md` when implemented, inheriting the glass surface (§6), tokens (§3), typography (§4), and motion (§5).
  * **Known Constraints**: Flat glass contact link-cards. The email contact form is completely retired.
* **Footer**: Renders name and minimal build copyright notes in a single line.
* **Button Component**: STATUS: pending restyle. The current `.btn-primary` styling is a placeholder inherited from the existing site and is scheduled to be redesigned. Do NOT treat current button styling as canonical. The restyled button spec will be added to this document (inheriting tokens §3, typography §4, motion §5) when it is implemented. Note: `.btn-primary` is a GLOBAL component used across multiple sections — any restyle affects the entire site.

---

## 11. Preserved Features & Behaviors (Reference)

This section documents how these features currently work, as a reference and fallback. These are NOT frozen — any of them may be intentionally changed, reworked, or replaced during implementation if a better approach is chosen. This record exists so that (1) new or rebuilt sections can match existing behavior for consistency, and (2) if a new approach is abandoned, the original behavior can be restored exactly. Deliberate changes are allowed; accidental loss is not. When in doubt, preserve — but preservation here is a default, not a prohibition.

### 1. Custom Cursor
* **Component**: [Cursor.tsx](src/components/ui/Cursor.tsx).
* **Target Cap**: Desktop-only. Runs `window.matchMedia("(hover: none)").matches` to disable mouse features on touch-based devices.
* **Elements**:
  * `#cur-dot` (cursor center point): size `7px` x `7px`, background `var(--text)`, border-radius `50%`, fixed-positioned, offset translation `-50% -50%`, transitions `background 0.3s`.
  * `#cur-ring` (smooth follow ring): size `32px` x `32px`, border `1px solid rgba(255,255,255,.25)`, border-radius `50%`, fixed-positioned, offset translation `-50% -50%`. Transitions `width .25s, height .25s, border-color .25s`.
* **Physics & Trail**:
  * Ring lag coefficient: `0.12` relative tracking speed. `rx += (mx - rx) * 0.12`.
  * Trail dot divs: `7` dot points (width/height `4px`, background `rgba(80,110,255,.4)`, border-radius `50%`, fixed-positioned).
  * Trail points follow the preceding item position with lag coefficient `0.35 - i * 0.03` (where `i` is trail dot index `0` to `6`).
  * Trail opacity calculation: `(7 - i) / 7 * 0.35`.
  * Trail scale falloff: `scale(${1 - i * 0.1})` (representing scale `1` down to `0.4`).
* **Interaction Expansion**: Hovering active targets matching `a, button, .hover-big` triggers expansion of `#cur-ring` to `52px` x `52px` and shifts border-color to `rgba(255,255,255,.42)`. Hires `MutationObserver` on `document.body` tracking `{ childList: true, subtree: true }` to dynamically bind enters/leaves on new elements.
* **Light Theme Overrides**: `#cur-ring` border-color overrides to `rgba(0,0,0,.2) !important`, `#cur-dot` background overrides to `#0d0f1a !important`.

### 2. Particle Background / Constellation
* **Component**: [ParticleBackground.tsx](src/components/ui/ParticleBackground.tsx).
* **Count**: `90` canvas particles.
* **Physics Values**:
  * Particle radius: `0.4px to 1.5px` (`Math.random() * 1.1 + 0.4`).
  * Particle velocity range: `(Math.random() - 0.5) * 0.44`.
  * Damping coefficient: `0.997` applied to coordinate velocities on each frame.
  * Boundary wrapping: Screen edge wrap loops particles exceeding viewport coordinates.
  * Fill color: `rgba(160,170,255, opacity)` (where base opacity ranges `0.08 to 0.44`).
* **Mouse Repulsion**: Pushes particles away from mouse position `mp` when squared distance `dd < 16000` (radius `< 126.49px`): `f = (126 - d) / 126 * 0.6; p.vx += dx / d * f * 0.04; p.vy += dy / d * f * 0.04;`.
* **Connections**: Lines link particles within a distance of `145px`. Stroke style: `rgba(100,110,255, opacity)`, where opacity scales by distance as `(1 - d / 145) * 0.1`. Line stroke width is `.5px`.

### 3. Mouse Spotlight
* **Component**: [Background.tsx](src/components/ui/Background.tsx).
* **Element ID**: `#spotlight-el` (fixed position, covers viewport, `zIndex: 1`, `pointerEvents: "none"`).
* **Dynamic Style**: Mouse movement updates background to `radial-gradient(600px circle at clientX clientY, rgba(68,102,255,.06), transparent 70%)` creating a subtle `600px` ambient light tracker.
* **Light Theme Overrides**: Hides spotlight element using `display: none` layout rules.

### 4. Film Grain
* **Component**: [Background.tsx](src/components/ui/Background.tsx).
* **Element Class**: `.grain-el` (fixed position, covers viewport, `zIndex: 1`, `pointerEvents: "none"`).
* **Pattern Source**: SVG fractal noise vector background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`.
* **Opacities**: `0.25` in dark mode, `0.1` in light mode overrides.

### 5. Background Orbs
* **Component**: [globals.css](src/app/globals.css) classes `.orb`, `.orb-1`, `.orb-2`, `.orb-3`.
* **Shared Styles**: `position: absolute; border-radius: 50%; filter: blur(110px); pointer-events: none;`.
* **Orb 1 (Top-Left)**:
  * Dimensions: size `700px` x `700px`.
  * Background: `radial-gradient(circle, #2a3fff, transparent 70%)`.
  * Opacity: `0.08`.
  * Position: `top: -200px; left: -150px;`.
  * Animation: `om1 22s ease-in-out infinite alternate`.
* **Orb 2 (Bottom-Right)**:
  * Dimensions: size `550px` x `550px`.
  * Background: `radial-gradient(circle, #7b1fde, transparent 70%)`.
  * Opacity: `0.07`.
  * Position: `bottom: -100px; right: -100px;`.
  * Animation: `om2 27s ease-in-out infinite alternate`.
* **Orb 3 (Center-Floating)**:
  * Dimensions: size `380px` x `380px`.
  * Background: `radial-gradient(circle, #0d50c8, transparent 70%)`.
  * Opacity: `0.06`.
  * Position: `top: 45%; left: 50%;` (centered).
  * Animation: `om3 32s ease-in-out infinite alternate`.

### 6. Scroll Progress Bar + Back-to-Top
* **Component**: [ScrollUtils.tsx](src/components/ui/ScrollUtils.tsx).
* **Scroll Progress Bar**: Fixed position at `top: 0; left: 0; zIndex: 500; height: 2px; width: prog%;`. Styled with gradient `linear-gradient(90deg, #4466ff, #9933ff, #ff33aa)` (blue ➔ purple ➔ pink), shadow glow `box-shadow: 0 0 8px rgba(100,100,255,.6)`, and transitions `width .05s linear`.
* **Back-to-Top ↑ Button**: Fixed position at `bottom: 36px; right: 36px; zIndex: 90; width: 44px; height: 44px;`. Display flex center, font size `16px`, border `1px solid var(--borderl)`, background `rgba(8,8,8,.88)`, color `var(--muted)`, backdrop-filter `blur(8px)`.
* **Transition**: Appears after `400px` scroll threshold: `opacity: show ? 1 : 0`, `transform: show ? translateY(0) : translateY(14px)`, `pointer-events: show ? auto : none`, with transitions `opacity .3s, transform .3s`.

### 7. Command Palette / Search
* **Component**: [CmdPalette.tsx](src/components/ui/CmdPalette.tsx).
* **Trigger**: Activated via `⌘K` or `Ctrl+K`.
* **Overlay**: `.cmd-overlay` backdrop blur `10px`, background `rgba(0,0,0,.72)` with search card `.cmd-box` (max-width `540px`, border `1px solid #252525`, background `#0e0e0e`, shadow `0 28px 80px rgba(0,0,0,.85)`).
* **Input**: `.cmd-input` (transparent, border bottom `1px solid var(--border)`, font size `14px` in `DM Mono`).
* **Filtering & List**: Fuzzy matches search query `q` against label name or category ignoring casing. List displays smooth scroll section links, dynamic projects (from `projects` dataset array, links to `p.repo` URL on enter), social page shortcuts, and theme toggle actions.
* **Keyboard Navigation**: `ArrowDown`/`ArrowUp` shifts active index `sel`, `Enter` triggers active item callback, `Escape` closes the modal overlay. Reset query and reset `sel: 0` on modal open.
* **Footer Hints**: Displays bottom hint row with font size `10px`, color `var(--dim)`, letter-spacing `.05em`, reading `↑↓ navigate`, `↵ select`, `esc close`.

### 8. Nav sliding-ink indicator
* **Component**: [Nav.tsx](src/components/layout/Nav.tsx) and class `.nav-ink`.
* **Layout**: Underline absolute line at `bottom: -1px; height: 1px;`. Background `var(--accent)`, glow shadow `box-shadow: 0 0 6px var(--accent)`. Transitions `left .3s cubic-bezier(.16,1,.3,1), width .3s cubic-bezier(.16,1,.3,1)`.
* **Behavior**: Checks scroll position backwards to identify active targets: `window.scrollY >= el.offsetTop - 220`. If active menu link exists, transitions ink `style.left` and `style.width` to link coordinates and sets `opacity: 1`, else sets `opacity: 0`.
* **Scrolled Nav**: `nav` gets class `.scrolled` when `window.scrollY > 40`, transitioning border color to `var(--border)` and background to `rgba(8,8,8,.92)`.

### 9. Marquee/Ticker
* **Component**: [Marquee.tsx](src/components/ui/Marquee.tsx) and classes `.marquee-wrap`, `.marquee-track`, `.marquee-item`.
* **Wrapper**: Overflow hidden, relative position, border top/bottom `1px solid var(--border)`, padding `13px 0`, background `var(--bg)`. Linear gradient side masks fade boundaries to transparent (`linear-gradient(90deg, var(--bg), transparent)` on left; `linear-gradient(-90deg, var(--bg), transparent)` on right).
* **Track**: Horizontal flex track with doubled array `[...marqueeItems, ...marqueeItems]` to loop seamlessly. Animates sideways: `marquee 32s linear infinite`.
* **Hover Interaction**: Pauses track scrolling on mouse hover: `.marquee-wrap:hover .marquee-track { animation-play-state: paused; }`.

### 10. Entrance Animation Vocabulary
* **Component**: [FadeIn.tsx](src/components/ui/FadeIn.tsx) and keyframes `hero-in`.
* **Standard FadeIn Wrapper**: Framer motion viewport trigger (`once: true, margin: "-40px"`), animates `opacity: 0 ➔ 1` and translates `y: 40px ➔ 0` over `.9s` with easing `[.16, 1, .3, 1]`.
* **Staggered Hero Sequence**: CSS animation delays using keyframe `hero-in` (fades in and translates `translateY(20px)` to `none` over `.8s` duration, both directions):
  * `.hero-el-1`: delay `.05s`
  * `.hero-el-2`: delay `.15s`
  * `.hero-el-3`: delay `.3s`
  * `.hero-el-4`: delay `.5s`
  * `.hero-el-5`: delay `.7s`
  * `.hero-el-6`: delay `.9s`
  * `.hero-el-7`: delay `1.1s`

### 11. Keyframe Catalog
* `shimmer` (`6s ease-in-out infinite`): Animates text linear-gradient positions to create moving shine highlights.
* `pulse-dot` (`2s infinite`): Cycles active state pill scales `1.0 to 1.4` and shifts opacity.
* `blink` (`0.7s infinite`): Blinks cursor pipe blocks in typewriter prompts.
* `scroll-line` (`2s ease-in-out infinite`): Animates scroll arrow icon opacities.
* `rotate-ring` (`4s linear infinite`): Spins conic-gradient borders on focus elements and avatar borders.
* `marquee` (`32s linear infinite`): Translates horizontal ticker tracks leftward by `-50%`.
* `om1` (`22s ease-in-out infinite alternate`): Translates top-left radial background orb across coordinate offsets.
* `om2` (`27s ease-in-out infinite alternate`): Translates bottom-right radial background orb across coordinate offsets.
* `om3` (`32s ease-in-out infinite alternate`): Scales center radial background orb `1.0 to 1.45`.
* `hero-in`: Slides hero element groups upward from `translateY(20px)` and fades in opacity.
