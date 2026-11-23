"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { meta, projects, sections } from "@/data";
import { toggleTheme, useTheme } from "@/lib/theme";
import { ArrowUpRight, FileText, Hash, Mail, Moon, Sun } from "@/components/icons";

type Item = { id: string; label: string; group: string; icon: ReactNode; run: () => void };

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CommandMenu({ onClose }: { onClose: () => void }) {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const restoreFocus = useRef(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<Item[]>(() => {
    // Navigating moves focus to the destination (so keyboard users land there)
    // instead of bouncing back to the button that opened the menu.
    const jump = (id: string) => () => {
      restoreFocus.current = false;
      onClose();
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
        // Temporarily focusable so keyboard users land here; cleaned up as soon as focus moves on.
        if (!el.hasAttribute("tabindex")) {
          el.setAttribute("tabindex", "-1");
          el.dataset.jumpTarget = "";
          el.addEventListener("blur", () => { el.removeAttribute("tabindex"); delete el.dataset.jumpTarget; }, { once: true });
        }
        el.focus({ preventScroll: true });
      });
    };
    const open = (url: string) => () => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      ...sections.map((s) => ({
        id: `section-${s}`, label: s, group: "Section", icon: <Hash />, run: jump(s.toLowerCase()),
      })),
      ...projects.map((p) => ({ id: `project-${p.id}`, label: p.name, group: "Project", icon: <Hash />, run: jump(p.id) })),
      { id: "email", label: "Send an email", group: "Contact", icon: <Mail />, run: () => { onClose(); window.location.href = `mailto:${meta.email}`; } },
      { id: "resume", label: "View résumé (PDF)", group: "Contact", icon: <FileText />, run: open(meta.resume) },
      { id: "github", label: "GitHub", group: "Link", icon: <ArrowUpRight />, run: open(meta.github) },
      { id: "linkedin", label: "LinkedIn", group: "Link", icon: <ArrowUpRight />, run: open(meta.linkedin) },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Preference",
        icon: theme === "dark" ? <Sun /> : <Moon />,
        run: () => { toggleTheme(); onClose(); },
      },
    ];
  }, [onClose, theme]);

  const q = query.trim().toLowerCase();
  const results = q ? items.filter((i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)) : items;
  const current = results[Math.min(active, results.length - 1)];

  // Lock page scroll and restore focus to whatever opened the menu.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
      if (restoreFocus.current) opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (current) document.getElementById(`cmd-${current.id}`)?.scrollIntoView({ block: "nearest" });
  }, [current]);

  // Keys are handled at window level while the menu is open, so they work wherever focus is
  // (e.g. after clicking the list's scrollbar). The ref always holds the latest handler.
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); current?.run(); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "Tab") { e.preventDefault(); inputRef.current?.focus(); } // the input is the only stop
  };
  const keyHandler = useRef(onKeyDown);
  useEffect(() => { keyHandler.current = onKeyDown; });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="cmd-in w-full max-w-[560px] overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl shadow-black/40"
      >
        <input
          ref={inputRef}
          autoFocus
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          placeholder="Jump to a section, project or link…"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-activedescendant={current ? `cmd-${current.id}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          className="w-full border-b border-border bg-transparent px-5 py-4 text-[15px] text-fg placeholder:text-subtle focus:outline-none"
        />
        <ul id="cmd-list" role="listbox" aria-label="Results" className="max-h-[340px] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-[14px] text-muted">No matches for “{query}”</li>}
          {results.map((item, i) => {
            const selected = item === current;
            return (
              <li
                key={item.id}
                id={`cmd-${item.id}`}
                role="option"
                aria-selected={selected}
                onMouseMove={() => setActive(i)}
                onClick={item.run}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] ${selected ? "text-fg" : "text-fg-2"}`}
                style={selected ? { background: "var(--surface-hover)" } : undefined}
              >
                <span className={selected ? "text-accent-fg" : "text-subtle"}>{item.icon}</span>
                <span className="flex-1 truncate">{item.label}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">{item.group}</span>
              </li>
            );
          })}
        </ul>
        <div className="flex gap-4 border-t border-border px-5 py-2.5 font-mono text-[11px] text-subtle">
          <span><kbd>↑</kbd> <kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
