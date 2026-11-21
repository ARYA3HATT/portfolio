import { meta } from "@/data";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-3 py-8 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {meta.name}
        </p>
        <p className="flex items-center gap-4">
          <span>Built with Next.js &amp; TypeScript</span>
          <a href="#top" className="link-arrow">Back to top ↑</a>
        </p>
      </div>
    </footer>
  );
}
