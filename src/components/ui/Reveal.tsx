"use client";
import { useEffect, useRef, type ReactNode } from "react";

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/**
 * Fades content up once as it scrolls into view.
 * Progressive enhancement: the server renders content fully visible. It is only
 * hidden-until-revealed when <html> has the `js` class (set by the head script),
 * and never under prefers-reduced-motion. See `[data-reveal]` in globals.css.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.__revealReady = true;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.in = "";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
