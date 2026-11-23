"use client";
import { useEffect, useRef } from "react";
import { formatMetric, parseMetric } from "@/lib/metric";

const DURATION = 1400;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Renders a metric that counts up from zero the first time it scrolls into view.
 * - The real value is server-rendered and exposed to screen readers via a sr-only
 *   copy; the animating digits are aria-hidden.
 * - Values that aren't a plain number (see parseMetric) render statically.
 * - Skipped entirely under prefers-reduced-motion.
 * - `delay` (ms) lets it wait for an entrance animation, e.g. the hero strip.
 */
export default function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parts = parseMetric(value);
    if (!el || !parts || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const run = () => {
      el.style.minWidth = `${el.offsetWidth}px`; // reserve the final width: no layout shift
      el.textContent = formatMetric(0, parts);
      const start = performance.now() + delay;
      const tick = (now: number) => {
        const t = Math.max(0, (now - start) / DURATION);
        el.textContent = t >= 1 ? value : formatMetric(parts.value * easeOutExpo(t), parts);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, delay]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="inline-block">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
