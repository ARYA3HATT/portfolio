"use client";
import { useEffect, useRef, type ReactNode } from "react";

// One observer shared by every <Reveal> on the page.
let sharedObserver: IntersectionObserver | null = null;
function observer() {
  sharedObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.dataset.in = "";
        delete el.dataset.pending;
        sharedObserver?.unobserve(el);
      }
    },
    // A share of the element (not a pixel margin), so even short blocks at the very
    // bottom of the page can trigger.
    { threshold: 0.1 },
  );
  return sharedObserver;
}

/**
 * Fades content up once as it scrolls into view.
 *
 * Progressive enhancement: the server HTML is fully visible. After hydration, only
 * content that is NOT already on screen is marked `data-pending` (hidden, see
 * "Scroll reveal" in globals.css) until it scrolls in. Anything the visitor can already
 * see is never hidden. Under reduced motion `data-pending` has no visual effect.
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
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      el.dataset.in = ""; // already visible: leave it exactly as rendered
      return;
    }
    el.dataset.pending = "";
    const io = observer();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <div ref={ref} data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
