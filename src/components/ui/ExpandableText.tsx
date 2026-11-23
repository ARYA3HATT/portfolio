"use client";
import { useEffect, useId, useRef, useState } from "react";

/**
 * Shows the first 2 (mobile) / 3 (desktop) lines of a long paragraph with a "Read more"
 * toggle. The toggle appears only when the text is actually cut off. Without JS the
 * clamp doesn't apply and the toggle is hidden (`.read-clamp` / `.js-only` in globals.css).
 */
export default function ExpandableText({ text, subject }: { text: string; subject: string }) {
  const [open, setOpen] = useState(false);
  // Best guess before measuring (~3 desktop lines), so the first render rarely changes.
  const [clipped, setClipped] = useState(text.length > 200);
  const ref = useRef<HTMLParagraphElement>(null);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const observer = new ResizeObserver(() => setClipped(el.scrollHeight > el.clientHeight + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  return (
    <div>
      <p ref={ref} id={id} className={`text-[15.5px] leading-[1.75] text-fg-2 ${open ? "" : "read-clamp"}`}>
        {text}
      </p>
      {(clipped || open) && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="js-only mt-2 min-h-[32px] items-center font-mono text-[12px] uppercase tracking-[0.12em] text-accent-fg underline-offset-4 hover:underline"
        >
          {open ? "Show less" : "Read more"}
          <span className="sr-only"> about {subject}</span>
        </button>
      )}
    </div>
  );
}
