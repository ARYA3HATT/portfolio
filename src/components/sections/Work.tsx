import { categoryLabels, projects, type Project } from "@/data";
import Constellation from "@/components/ui/Constellation";
import CountUp from "@/components/ui/CountUp";
import ExpandableText from "@/components/ui/ExpandableText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { TechList } from "@/components/ui/TechChip";
import { ArrowUpRight } from "@/components/icons";

function ExternalLink({ href, children, srLabel, className }: { href: string; children: React.ReactNode; srLabel: string; className: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} <ArrowUpRight size={15} />
      <span className="sr-only"> {srLabel} (opens in a new tab)</span>
    </a>
  );
}

/** The project's headline outcome: measured results if it has them, otherwise its core idea. */
function Payoff({ project }: { project: Project }) {
  if (project.results?.length) {
    return (
      <div>
        <p className="label mb-3">Results</p>
        <dl className="flex flex-wrap gap-x-8 gap-y-5 md:gap-x-12">
          {project.results.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="label mt-2">{m.label}</dt>
              <dd className="font-display text-[34px] font-bold leading-none tracking-[-0.02em] text-fg md:text-[48px]">
                <CountUp value={m.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  if (project.coreIdea) {
    return (
      <div>
        <p className="label mb-3">Core idea</p>
        <p className="border-l-2 border-accent pl-4 text-[16px] leading-[1.65] text-fg md:text-[17px]">{project.coreIdea}</p>
      </div>
    );
  }
  return null;
}

function FeaturedProject({ project: p }: { project: Project }) {
  return (
    <Reveal>
      <article
        id={p.id}
        aria-labelledby={`${p.id}-title`}
        className="card group grid scroll-mt-24 gap-7 p-5 sm:p-8 md:grid-cols-12 md:gap-12 md:p-10"
      >
        <div className="flex flex-col md:col-span-5">
          <Constellation variant={p.visualType} seed={p.id} className="-mx-3 -mt-2 mb-4 h-24 w-[calc(100%+24px)] sm:h-32 md:mb-5 md:h-44" />
          <p className="label text-accent-fg">{categoryLabels[p.category]}</p>
          <h3 id={`${p.id}-title`} className="mt-3 font-display text-[26px] font-bold leading-[1.1] tracking-[-0.02em] text-fg text-balance md:text-[30px]">
            {p.name}
          </h3>
          <p className="mt-3 text-[15.5px] leading-snug text-muted">{p.tagline}</p>
          <ul aria-label="Status" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 md:mt-5 md:flex-col">
            {p.status.map((s) => (
              <li key={s} className="status">{s}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-auto md:pt-8">
            <ExternalLink href={p.repo} srLabel={`${p.name} source code on GitHub`} className="btn btn-ghost btn-sm">
              Code
            </ExternalLink>
            {p.paper && (
              <ExternalLink href={p.paper} srLabel={`${p.name} paper`} className="link-arrow text-[14px]">
                Paper
              </ExternalLink>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-7 md:col-span-7 md:gap-8 md:border-l md:border-border md:pl-12">
          <Payoff project={p} />
          <ExpandableText text={p.overview} subject={p.name} />
          <div>
            <p className="label mb-3">Stack</p>
            <TechList items={p.stack} label={`${p.name} tech stack`} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <li>
      <Reveal className="h-full">
        <article id={p.id} aria-labelledby={`${p.id}-title`} className="card group relative flex h-full scroll-mt-24 flex-col p-6 md:p-7">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <Constellation
              variant="generic"
              seed={p.id}
              className="absolute inset-x-0 top-0 h-28 w-full opacity-35 [mask-image:linear-gradient(to_bottom,#000,transparent)]"
            />
          </div>
          <div className="relative flex items-baseline justify-between gap-4">
            <p className="label text-accent-fg">{categoryLabels[p.category]}</p>
            <p className="font-mono text-[12px] text-subtle">{p.status[0]}</p>
          </div>
          <h4 id={`${p.id}-title`} className="relative mt-3 font-display text-[21px] font-bold leading-tight tracking-[-0.01em] text-fg">
            {p.name}
          </h4>
          <p className="relative mt-3 text-[15px] leading-[1.65] text-fg-2">{p.overview}</p>
          {p.results && (
            <p className="relative mt-4 font-mono text-[13px] text-fg">
              {p.results.map((r) => `${r.value} ${r.label}`).join("  ·  ")}
            </p>
          )}
          <div className="relative mt-auto flex flex-col gap-5 pt-6">
            <TechList items={p.stack} label={`${p.name} tech stack`} />
            <ExternalLink href={p.repo} srLabel={`for ${p.name} on GitHub`} className="link-arrow self-start text-[14px]">
              View code
            </ExternalLink>
          </div>
        </article>
      </Reveal>
    </li>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.tier === "flagship");
  const more = projects.filter((p) => p.tier === "grid");

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="work-title" index="01" eyebrow="Selected work" title="Things I've" em="built" />
          <Reveal className="max-w-[26em] text-[16px] text-muted">
            Featured builds with the results they produced, followed by smaller projects.
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col gap-5 md:mt-20 md:gap-8">
          {featured.map((p) => (
            <FeaturedProject key={p.id} project={p} />
          ))}
        </div>

        <h3 className="mt-16 font-display text-[26px] font-bold tracking-[-0.02em] text-fg md:mt-32">More projects</h3>
        <ul className="mt-6 grid gap-5 md:mt-8 md:grid-cols-2 md:gap-6">
          {more.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
