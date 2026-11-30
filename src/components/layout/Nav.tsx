"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { toggleTheme, useTheme } from "@/lib/theme";
import { Close, Menu, Moon, Search, Sun } from "@/components/icons";
import { sections as NAV_LINKS } from "@/data";

export default function Nav({ onOpenMenu }: { onOpenMenu: () => void }) {
  const theme = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const inkRef = useRef<HTMLSpanElement>(null);

  // Solid background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section occupying the middle of the viewport.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.toLowerCase());
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const hero = document.getElementById("top");
    const heroObserver = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), { rootMargin: "-45% 0px -50% 0px" });
    if (hero) heroObserver.observe(hero);
    return () => { observer.disconnect(); heroObserver.disconnect(); };
  }, []);

  // Slide the underline under the active link. Positioned on every `active` change,
  // and re-measured (one observer for the nav's lifetime) when fonts finish loading or
  // the nav resizes, since both change link widths.
  const activeRef = useRef(active);
  const placeInk = useCallback(() => {
    const ink = inkRef.current;
    const list = listRef.current;
    if (!ink || !list) return;
    const id = activeRef.current;
    const link = id ? list.querySelector<HTMLElement>(`[data-id="${id}"]`) : null;
    if (!link) { ink.style.opacity = "0"; return; }
    ink.style.left = `${link.offsetLeft + 12}px`;
    ink.style.width = `${link.offsetWidth - 24}px`;
    ink.style.opacity = "1";
  }, []);
  useLayoutEffect(() => {
    activeRef.current = active;
    placeInk();
  }, [active, placeInk]);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(placeInk);
    ro.observe(list);
    document.fonts?.ready.then(placeInk);
    return () => ro.disconnect();
  }, [placeInk]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-border backdrop-blur-md" : "border-transparent"
      }`}
      style={solid ? { background: "color-mix(in srgb, var(--bg) 82%, transparent)" } : undefined}
    >
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-h-[44px] items-center gap-2.5 font-display text-[17px] font-extrabold tracking-tight text-fg">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-[12px] text-on-accent">PB</span>
          <span className="hidden sm:inline">Priyanshu Bajpai</span>
          <span className="sr-only sm:hidden">Priyanshu Bajpai, back to top</span>
        </a>

        <ul ref={listRef} className="relative hidden items-center md:flex">
          {NAV_LINKS.map((l) => {
            const id = l.toLowerCase();
            return (
              <li key={l}>
                <a
                  href={`#${id}`}
                  data-id={id}
                  aria-current={active === id ? "true" : undefined}
                  className={`block px-3 py-5 text-[14px] transition-colors ${active === id ? "text-fg" : "text-muted hover:text-fg"}`}
                >
                  {l}
                </a>
              </li>
            );
          })}
          <li aria-hidden="true"><span ref={inkRef} className="nav-ink" /></li>
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open command menu"
            aria-keyshortcuts="Meta+K Control+K"
            className="hidden h-10 items-center gap-2 rounded-full border border-border-strong px-3.5 text-[13px] text-muted transition-colors hover:text-fg md:inline-flex"
          >
            <Search size={14} />
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:text-fg"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-border-strong text-fg md:hidden"
          >
            {mobileOpen ? <Close size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!mobileOpen} className="border-t border-border md:hidden">
        <ul className="container-page flex flex-col py-3">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center font-display text-[22px] font-bold text-fg"
              >
                {l}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <button
              type="button"
              onClick={() => { setMobileOpen(false); onOpenMenu(); }}
              className="btn btn-ghost w-full"
            >
              <Search size={15} /> Search the site
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
