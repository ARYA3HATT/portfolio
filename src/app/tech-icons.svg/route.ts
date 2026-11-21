import { projects, skills } from "@/data";
import { spriteSymbols } from "@/lib/techIcons";

// Every brand logo used on the site, served once as a cacheable SVG sprite
// (built at compile time). Chips reference symbols with <use href="/tech-icons.svg#id">,
// so logo paths never bloat the page HTML.
export const dynamic = "force-static";

export function GET() {
  const symbols = spriteSymbols([...skills.flatMap((g) => g.chips), ...projects.flatMap((p) => p.stack)]);
  const body = `<svg xmlns="http://www.w3.org/2000/svg">${symbols
    .map((s) => `<symbol id="${s.id}" viewBox="0 0 24 24"><path d="${s.path}"/></symbol>`)
    .join("")}</svg>`;
  return new Response(body, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" },
  });
}
