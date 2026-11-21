"use client";
import { useId, useState } from "react";

/** Shows the first few lines of a long paragraph with a "Read more" toggle. */
export default function ExpandableText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <p
        id={id}
        className={`text-[15.5px] leading-[1.75] text-fg-2 ${open ? "" : "line-clamp-2 md:line-clamp-3"}`}
      >
        {text}
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="mt-2 inline-flex min-h-[32px] items-center font-mono text-[12px] uppercase tracking-[0.12em] text-accent-fg hover:underline underline-offset-4"
      >
        {open ? "Show less" : "Read more"}
      </button>
    </div>
  );
}
