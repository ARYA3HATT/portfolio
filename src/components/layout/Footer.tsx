import { meta } from "@/data";

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="container-page flex flex-col gap-3 py-8 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {meta.name}
        </p>
        <p className="flex items-center gap-4">
          <span>Built with Next.js &amp; TypeScript</span>
          <a href="#top" className="link-arrow">Back to top ↑</a>
        </p>
      </div>
      {/* Decorative sign-off: the name set edge to edge, cropped by the page bottom,
          lit by the cursor (PointerLight → --lx/--ly). The real name is in the © line.
          Not wrapped in <Reveal>: it is the last ~60px of the page, so it could never
          cross Reveal's in-view threshold and would stay hidden. */}
      <div className="container-page">
        <div aria-hidden="true" data-light className="wordmark">
          {meta.name}
        </div>
      </div>
    </footer>
  );
}
