"use client";
import { useCallback, useEffect, useState } from "react";
import Nav from "./Nav";
import CommandMenu from "./CommandMenu";

declare global {
  interface Window {
    __hydrated?: boolean;
  }
}

/** Nav + ⌘K command menu, which share the "menu open" state and keyboard shortcuts. */
export default function SiteChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const open = useCallback(() => setMenuOpen(true), []);
  const close = useCallback(() => setMenuOpen(false), []);

  // Tells the head script the app is alive (see lib/themeScript.ts).
  useEffect(() => { window.__hydrated = true; }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen((v) => !v);
        return;
      }
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setMenuOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Nav onOpenMenu={open} />
      {menuOpen && <CommandMenu onClose={close} />}
    </>
  );
}
