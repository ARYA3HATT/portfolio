<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Adding a New Project (from a GitHub link)

When the user gives a GitHub repo URL and asks to add it to the portfolio (e.g. "add this to my portfolio, below RAG: <url>" or "above RAG"), follow this EXACTLY.

### Step 0 — Safety
`git add -A && git commit -m "checkpoint before adding project <name>"`

### Step 1 — Position
Projects render in `projects` array order in `src/data/index.ts` (earlier = higher on page).
- "below/after RAG" → insert immediately AFTER the RAG entry (id: `"rag-vapt"`).
- "above/before RAG" / "new lead" → insert immediately BEFORE it (index 0).
Inserting shifts later projects down automatically; never renumber.

### Step 2 — Read the repo and DRAFT the entry
Read the repo (README, code, structure, languages, dependencies). Draft a project object matching the CURRENT `Project` schema:

```typescript
export interface Project {
  id: string;                       // unique slug
  name: string;                     // display title
  tagline: string;                  // one-line hook
  tier: "flagship" | "grid";        // flagship = featured card; grid = compact card
  category: "genai" | "ml" | "data" | "cyber" | "fs";  // shown as the card label
  status: string[];                 // one or more status chips (RAG has two)
  overview: string;                 // 2-3 sentence overview
  stack: string[];                  // technologies (render as monochrome icon chips)
  results?: { value: string; label: string }[];  // RESULTS mode (used for flagship results)
  coreIdea?: string;                // CORE IDEA mode (use results OR coreIdea, never both)
  visualType: "retrieval-graph" | "pipeline-flow" | "scatter-outliers" | "series-line" | "decision-tree" | "generic";
  repo: string;                     // primary GitHub URL
  paper?: string;                   // optional secondary link
}
```

Infer: `id`, `name`, `tagline`, `overview` (2-3 sentences, no buzzwords), `stack` (technologies auto-rendered as icon chips), `category` (match the enum), `status` (array of short chips), `results` (`{value,label}[]`) OR `coreIdea` (one sentence — use ONE, never both), `visualType` (`retrieval-graph` / `pipeline-flow` / `scatter-outliers` / `series-line` / `decision-tree` / `generic`), `tier` (`flagship` featured card or `grid` compact card), `repo` (the URL), and `paper` (optional).

### Step 3 — CONFIRM before writing (accuracy gate)
Do NOT insert yet. Show the drafted entry and FLAG for the user to confirm:
1. ANY metric/number from the README not certainly a real, verified result — user must confirm each.
   NEVER put unverified/placeholder metrics on the portfolio.
2. The chosen tier and visualType.
3. The category and the overview's framing/tone.
Wait for confirmation/edits. Accuracy of claims is non-negotiable.

### Step 4 — Insert and verify
After confirmation, add the object at the chosen position. Run `npx tsc --noEmit`, `npx eslint .` and `npm run build` (all must pass). Verify it renders at the right position (featured card or compact card), the constellation shows, chips render, and the payoff (Results or Core idea) displays.

### Hard rules
- DATA-ONLY addition. Existing components (`FeaturedProject` / `ProjectCard` in `src/components/sections/Work.tsx`, and `Constellation`) render all layout, typography and motion from data. Do NOT touch any component, the design system (`DESIGN.md`), fonts, animations, or other projects.
- The hero proof strip (`highlights` in `src/data/index.ts`) is curated separately — only change it if the user asks, and every value must match a project result exactly.
- If a technology has a real logo in `simple-icons` that isn't mapped yet, you may add it to `src/lib/techIcons.ts`; otherwise it renders as a text-only chip (that's fine).
- GitHub repo is the only project link (+ optional paper). Never add a demo link.
- Array position controls order; no manual numbering field.
- A new project must not alter anything else.
