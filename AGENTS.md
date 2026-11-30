<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio — agent instructions

Personal portfolio (Next.js 16, React 19, Tailwind v4, TypeScript). Read these before changing anything:

| File | What it governs |
|---|---|
| `src/data/index.ts` | **All content.** Components render whatever this file says. |
| `src/data/validate.ts` | Build-time content rules. A violation fails `npm run build` with a readable list. |
| `DESIGN.md` | Tokens, type, components, motion rules. |
| `docs/interactions.md` | Every animation/interaction: how it works, files, gotchas, test checklist. |

**Verification command for any change:** `npm run check` (= `tsc --noEmit && eslint . && next build`). It must pass.

---

## Adding a new project (from a GitHub link)

When the user gives a GitHub repo URL and asks to add it (e.g. "add this to my portfolio, below RAG: <url>"), follow this **exactly**. It is a **data-only** change: no component, style or doc edits are needed for a normal project, and none are allowed unless the user asks.

### Step 0 — Safety
`git add -A && git commit -m "checkpoint before adding project <name>"`

### Step 1 — Position
Projects render in `projects` array order (earlier = higher on the page). Featured (`tier: "flagship"`) and compact (`tier: "grid"`) projects are rendered in separate groups, each in array order.
- "below/after RAG" → insert immediately AFTER the entry with `id: "rag-vapt"`.
- "above/before RAG" / "new lead" → insert immediately BEFORE it (index 0).
- Never renumber anything; there is no numbering field.

### Step 2 — Read the repo and DRAFT the entry
Read the repo (README, code, structure, dependencies). Draft an object matching the `Project` interface in `src/data/index.ts`:

```ts
{
  id: "kebab-case-slug",        // unique; becomes the #anchor; must NOT be top/main/work/about/skills/contact
  name: "Display Title",
  tagline: "One-line hook",
  tier: "flagship" | "grid",    // flagship = big featured card; grid = compact card
  category: "genai" | "ml" | "data" | "cyber" | "fs",   // shown as the card's label
  status: ["Short chip"],       // ≥1, sentence case, e.g. "Personal project", "Kaggle competition"
  overview: "2–3 sentences, plain language, no buzzwords.",
  stack: ["Python", "FastAPI"], // ≥1; logo shown automatically if one is mapped, else text chip
  results?: [{ value: "0.91", label: "F1 score" }],     // EITHER results…
  coreIdea?: "One sentence on the key technical idea.", // …OR coreIdea — never both
  visualType: "retrieval-graph" | "pipeline-flow" | "scatter-outliers" | "series-line" | "decision-tree" | "generic",
  repo: "https://github.com/<owner>/<repo>",
  paper?: "https://…",          // optional second link
}
```

**Choosing `visualType`** (flagship only; compact cards always render `generic`). The visual animates a data flow that should match how the project works:

| `visualType` | Pick it when the project is… | What the hover animation shows |
|---|---|---|
| `retrieval-graph` | RAG, semantic search, retrieval | chunks → retrievers → answer |
| `pipeline-flow` | multi-stage / multi-agent / orchestration pipeline | packets through parallel stages + a feedback loop |
| `scatter-outliers` | anomaly / fraud / outlier detection | a scan line that flags outliers |
| `series-line` | time series, forecasting, markets | a packet tracing a rising series |
| `decision-tree` | adaptive testing, trees, decision/recommendation logic | paths from root to a final estimate |
| `generic` | anything else, or unsure | a seeded walk through a cluster — always safe |

Never invent a new `visualType` for a project. If none fits, use `generic`. Adding a new type is a component change: only on explicit request, following `docs/interactions.md` §4.

**Payoff rules (enforced by `validate.ts`):**
- `tier: "flagship"` → must have `results` **or** `coreIdea` (exactly one). Otherwise the build fails.
- `tier: "grid"` → may have either or neither, never both.
- `results` values are displayed verbatim. A plain number with an optional unit (`0.91`, `98%`, `200K`) counts up on screen; anything else (`0.69→0.81`, `p=0.0023`) shows statically. Both are fine. **Never reformat a number to make it animate.**

### Step 3 — CONFIRM before writing (accuracy gate)
Do NOT insert yet. Show the drafted entry and ask the user to confirm:
1. **Every metric/number.** Anything from a README that is not certainly a real, verified result must be confirmed by the user, item by item. NEVER put unverified or placeholder metrics on the portfolio.
2. The chosen `tier` and `visualType` (say why, using the table above).
3. The `category` and the overview's framing and tone.

Wait for confirmation or edits. Accuracy of claims is non-negotiable.

### Step 4 — Insert and verify
1. Add the object at the chosen position.
2. If a stack item has an official logo in the `simple-icons` package that isn't mapped yet, you MAY add it to `src/lib/techIcons.ts` (import + one map line). Nothing else.
3. Run `npm run check`. Must pass. If the content check fails, fix the **data**, never the validator.
4. With `npm run dev` running, check at http://localhost:3000:
   - the card is in the right position and its `#id` link works;
   - the payoff shows (Results numbers count up once, or the Core idea);
   - featured: the visual draws in on scroll; on hover, packets flow and the card border lights under the cursor;
   - phone width (390px): no sideways scroll, and the card reads well.
5. Commit: `git commit -m "content: add <project name>"`.

### Hard rules
- **Data-only.** Do not touch components, `globals.css`, `DESIGN.md`, fonts, animations, or other projects' entries when adding a project.
- **Hero results strip** (`highlights`): curated separately. Change it only if the user asks. It must have exactly 3 entries, and each `value` + `label` must match a result of its `projectId` exactly (enforced).
- GitHub repo is the only project link (+ optional `paper`). Never add a demo link.
- Array position controls order. A new project must not alter anything else.
- Never weaken `src/data/validate.ts` to make a build pass.

---

## Changing design or interactions (only when the user asks)

- Read `DESIGN.md` and `docs/interactions.md` first, and update them in the same change.
- **Colours:** only through the tokens in `globals.css`. Any new text colour must pass WCAG AA (≥ 4.5:1) on `--bg` and `--card` in both themes.
- **Motion:** must be skipped under `prefers-reduced-motion`, must not loop on text, and must pause when off screen.
- **Cards (`.card`) must not use `overflow: hidden`.** It clips the cursor-lit border; clip decorative children with their own rounded wrapper.
- **Never set CSS `opacity` on SMIL-animated SVG elements** (it freezes the animation).
- **`<Reveal>` must never hide content that is already on screen.** It only marks off-screen content as pending; keep it that way (see `docs/interactions.md`, "Scroll reveal").
- If a `globals.css` edit doesn't show in `next dev`, restart the dev server (`rm -rf .next/dev && npm run dev`); this is a known Turbopack dev quirk.
- Never push or deploy without the user's explicit go-ahead. Work happens on local branches; the user reviews on localhost first.
