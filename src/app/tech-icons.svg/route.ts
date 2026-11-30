import { spriteMarkup } from "@/lib/techSprite";

// Every brand logo used on the site, served once as an SVG sprite built at compile time.
// Chips reference it as `${spriteHref}#ti-<name>`; the href carries a content hash
// (lib/techSprite.ts), so the file can be cached forever.
export const dynamic = "force-static";

export function GET() {
  return new Response(spriteMarkup, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
