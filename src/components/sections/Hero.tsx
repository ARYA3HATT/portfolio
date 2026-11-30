import type { CSSProperties } from "react";
import { highlights, meta } from "@/data";
import Constellation from "@/components/ui/Constellation";
import CountUp from "@/components/ui/CountUp";
import { ArrowDown, ArrowUpRight } from "@/components/icons";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="cst-live pointer-events-none absolute -right-40 top-16 -z-10 hidden w-[680px] opacity-60 [mask-image:radial-gradient(closest-side,#000_55%,transparent)] lg:block xl:-right-16">
        {/* Starts on screen, so it draws itself in on load (.cst-intro) rather than via <Reveal>. */}
        <Constellation variant="hero" seed="priyanshu-bajpai" flow="always" className="cst-intro h-auto w-full" />
      </div>

      <div className="container-page">
        <p className="status rise" style={step(0)}>{meta.availability}</p>

        {/* Each line rises from behind its own clipping edge (.name-line, globals.css). */}
        <h1
          id="hero-title"
          aria-label={meta.name}
          className="mt-6 font-display text-[clamp(40px,11.5vw,96px)] font-extrabold leading-[1] tracking-[-0.04em] text-fg"
        >
          <span className="name-line"><span style={step(1)}>Priyanshu</span></span>
          <span className="name-line"><span className="text-muted" style={step(2)}>Bajpai</span></span>
        </h1>

        <p className="rise mt-6 font-display text-[clamp(20px,2.4vw,28px)] font-semibold tracking-[-0.01em] text-fg" style={step(3)}>
          {meta.title}
        </p>
        <p className="rise mt-4 max-w-[36em] text-[17px] leading-[1.7] text-muted md:text-[18px]" style={step(4)}>
          {meta.lead} {meta.proof}
        </p>

        <div className="rise mt-8 flex flex-wrap items-center gap-3" style={step(5)}>
          <a href="#work" className="btn btn-primary">
            View work <ArrowDown />
          </a>
          <a href={meta.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Résumé <ArrowUpRight />
            <span className="sr-only">(PDF, opens in a new tab)</span>
          </a>
          <a href="#contact" className="link-arrow ml-2 text-[15px]">
            Get in touch
          </a>
        </div>

        <ul
          aria-label="Selected results"
          className="rise mt-12 grid overflow-hidden rounded-2xl border border-border sm:grid-cols-3 md:mt-16"
          style={step(6)}
        >
          {highlights.map((h, i) => (
            <li key={h.projectId} className={i > 0 ? "border-t border-border sm:border-l sm:border-t-0" : undefined}>
              <a
                href={`#${h.projectId}`}
                className="group relative block h-full bg-surface p-5 transition-colors hover:bg-[var(--surface-hover)] md:p-7"
              >
                <span className="block font-display text-[36px] font-bold leading-none tracking-[-0.02em] text-fg md:text-[44px]">
                  {/* waits for the strip's entrance animation (.rise, step 6) */}
                  <CountUp value={h.value} delay={500 + i * 120} />
                </span>
                <span className="label mt-3 block">{h.label}</span>
                <span className="mt-3 block text-[14px] leading-snug text-muted">{h.context}</span>
                <ArrowDown
                  size={16}
                  className="absolute right-5 top-5 text-subtle opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
