"use client";
import { useEffect, useId, useRef, useState } from "react";

/**
 * Shows the first few lines of a long paragraph with a "Read more" toggle.
 * The toggle only appears when the text is actually cut off.
 */
export default function ExpandableText({ text, subject }: { text: string; subject: string }) {
  const [open, setOpen] = useState(false);
  const [clipped, setClipped] = useState(true);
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
      <p
        ref={ref}
        id={id}
        className={`text-[15.5px] leading-[1.75] text-fg-2 ${open ? "" : "line-clamp-2 md:line-clamp-3"}`}
      >
        {text}
      </p>
      {(clipped || open) && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="mt-2 inline-flex min-h-[32px] items-center font-mono text-[12px] uppercase tracking-[0.12em] text-accent-fg underline-offset-4 hover:underline"
        >
          {open ? "Show less" : "Read more"}
          <span className="sr-only"> about {subject}</span>
        </button>
      )}
    </div>
  );
}
