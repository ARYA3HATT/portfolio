"use client";
import { useEffect } from "react";

/**
 * Feeds the cursor position into whichever lit surface it is over, as
 * --lx / --ly custom properties (px, relative to that element). CSS does
 * the rest — see "Pointer light" in globals.css. Lit surfaces: every `.card`
 * and anything marked `data-light`.
 *
 * One passive listener for the whole page, throttled to one write per frame.
 * Mouse/trackpad only; touch devices never attach it.
 */
export default function PointerLight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      if (!last) return;
      const target = (last.target as Element | null)?.closest<HTMLElement>(".card, [data-light]");
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty("--lx", `${last.clientX - r.left}px`);
      target.style.setProperty("--ly", `${last.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
