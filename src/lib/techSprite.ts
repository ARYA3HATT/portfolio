import { projects, skills } from "@/data";
import { spriteSymbols } from "./techIcons";

// The logo sprite served at /tech-icons.svg (src/app/tech-icons.svg/route.ts).
// Its URL carries a content hash, so a deploy that adds a logo changes the URL and no
// visitor ever gets a stale cached sprite; that also lets it be cached "immutable".

const symbols = spriteSymbols([...skills.flatMap((g) => g.chips), ...projects.flatMap((p) => p.stack)]);

export const spriteMarkup = `<svg xmlns="http://www.w3.org/2000/svg">${symbols
  .map((s) => `<symbol id="${s.id}" viewBox="0 0 24 24"><path d="${s.path}"/></symbol>`)
  .join("")}</svg>`;

function hash(str: string) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export const spriteHref = `/tech-icons.svg?v=${hash(spriteMarkup)}`;
