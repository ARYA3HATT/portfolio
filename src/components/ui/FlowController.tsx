"use client";
import { useEffect } from "react";

/**
 * Plays the "data flow" layer of each <Constellation> only when it should run:
 *
 *   data-flow="hover"  → on screen AND its card (.group) is hovered.
 *                        On touch devices (no hover) → simply on screen.
 *   data-flow="always" → on screen (hero / contact backdrops).
 *
 * Every SVG timeline starts paused, so off-screen visuals cost nothing.
 * Running visuals get the `cst-flowing` class, which reveals packets/routes
 * (see "Living visuals" in globals.css). Does nothing under reduced motion,
 * leaving every visual static.
 */
export default function FlowController() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canHover = window.matchMedia("(hover: hover)").matches;
    const svgs = [...document.querySelectorAll<SVGSVGElement>("svg[data-flow]")];
    const visible = new Set<SVGSVGElement>();
    const hovered = new Set<SVGSVGElement>();

    const update = (svg: SVGSVGElement) => {
      const wants = svg.dataset.flow === "always" || !canHover || hovered.has(svg);
      const on = visible.has(svg) && wants;
      if (on === svg.classList.contains("cst-flowing")) return;
      svg.classList.toggle("cst-flowing", on);
      if (on) svg.unpauseAnimations();
      else svg.pauseAnimations();
    };

    svgs.forEach((svg) => svg.pauseAnimations());

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const svg = e.target as SVGSVGElement;
          if (e.isIntersecting) visible.add(svg);
          else visible.delete(svg);
          update(svg);
        }
      },
      { threshold: 0.3 },
    );
    svgs.forEach((svg) => io.observe(svg));

    const cleanups: (() => void)[] = [];
    if (canHover) {
      for (const svg of svgs) {
        if (svg.dataset.flow !== "hover") continue;
        const card = svg.closest<HTMLElement>(".group");
        if (!card) continue;
        const enter = () => { hovered.add(svg); update(svg); };
        const leave = () => { hovered.delete(svg); update(svg); };
        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointerenter", enter);
          card.removeEventListener("pointerleave", leave);
        });
      }
    }

    return () => {
      io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);
  return null;
}
