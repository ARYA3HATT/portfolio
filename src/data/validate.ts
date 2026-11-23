import { highlights, projects, sections, skills } from "./index";

/**
 * Build-time content guardrails. Called from src/app/page.tsx, so `npm run build`
 * (and `next dev`) fail with a readable message instead of shipping a page with a
 * broken anchor, a missing payoff, or a hero number that no project backs up.
 *
 * Rules are documented in AGENTS.md ("Adding a new project") and docs/interactions.md.
 */
export function validateContent() {
  const errors: string[] = [];
  const fail = (msg: string) => errors.push(`• ${msg}`);

  // Ids double as on-page anchors (#id), so they must be URL-safe and must not
  // collide with section anchors or each other.
  const reserved = new Set(["top", "main", ...sections.map((s) => s.toLowerCase())]);
  const seen = new Set<string>();
  for (const p of projects) {
    const where = `project "${p.id}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) fail(`${where}: id must be a lowercase-kebab slug (a-z, 0-9, hyphens).`);
    if (reserved.has(p.id)) fail(`${where}: id clashes with a page section anchor (${[...reserved].join(", ")}).`);
    if (seen.has(p.id)) fail(`${where}: duplicate id.`);
    seen.add(p.id);

    if (!p.name.trim() || !p.tagline.trim() || !p.overview.trim()) fail(`${where}: name, tagline and overview are required.`);
    if (!p.status.length) fail(`${where}: needs at least one status chip.`);
    if (!p.stack.length) fail(`${where}: stack must list at least one technology.`);
    if (!/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(p.repo)) fail(`${where}: repo must be a https://github.com/<owner>/<repo> URL.`);
    if (p.paper && !/^https:\/\//.test(p.paper)) fail(`${where}: paper must be an https URL.`);

    const hasResults = !!p.results?.length;
    const hasCore = !!p.coreIdea?.trim();
    if (hasResults && hasCore) fail(`${where}: use results OR coreIdea, never both.`);
    if (p.tier === "flagship" && !hasResults && !hasCore) fail(`${where}: featured (flagship) projects must have results or a coreIdea — the card's payoff block would be empty.`);
    p.results?.forEach((r, i) => {
      if (!r.value.trim() || !r.label.trim()) fail(`${where}: results[${i}] needs both value and label.`);
    });
  }

  // Hero proof strip: exactly three, each copied verbatim from a real project result.
  if (highlights.length !== 3) fail(`highlights: the hero strip is designed for exactly 3 entries (found ${highlights.length}).`);
  for (const h of highlights) {
    const p = projects.find((x) => x.id === h.projectId);
    if (!p) { fail(`highlight "${h.value}": projectId "${h.projectId}" does not exist.`); continue; }
    if (!p.results?.some((r) => r.value === h.value && r.label === h.label))
      fail(`highlight "${h.value} ${h.label}": must match one of ${p.id}'s results exactly (value and label).`);
  }

  const skillIds = new Set<string>();
  for (const g of skills) {
    if (skillIds.has(g.id)) fail(`skills: duplicate group id "${g.id}".`);
    skillIds.add(g.id);
  }

  if (errors.length) {
    throw new Error(`Portfolio content check failed (src/data/index.ts):\n${errors.join("\n")}`);
  }
}
