import { meta } from "@/data";
import Constellation from "@/components/ui/Constellation";
import CopyEmail from "@/components/ui/CopyEmail";
import Reveal from "@/components/ui/Reveal";
import { ArrowUpRight, Mail } from "@/components/icons";

const HEADING = { title: "Let's", em: "talk" };

const links = [
  { label: "GitHub", detail: meta.githubHandle, href: meta.github },
  { label: "LinkedIn", detail: meta.linkedinHandle, href: meta.linkedin },
  { label: "Résumé", detail: "PDF", href: meta.resume },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-page">
        <Reveal>
          <div className="card cst-live relative px-6 py-14 sm:px-12 md:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
              <Constellation
                variant="hero"
                seed="contact"
                flow="always"
                className="absolute -right-28 -top-24 hidden w-[560px] opacity-50 [mask-image:radial-gradient(closest-side,#000_50%,transparent)] md:block"
              />
            </div>
            <div className="relative">
              <p className="eyebrow">04 — Contact</p>
              <h2 id="contact-title" aria-label={`${HEADING.title} ${HEADING.em}`} className="section-title mt-4 text-[clamp(44px,7.5vw,92px)]">
                {HEADING.title}{" "}
                <em>{HEADING.em}</em>
              </h2>
              <p className="mt-6 max-w-[34em] text-[17px] leading-[1.7] text-fg-2 md:text-[18px]">
                Open to AI/ML and Data Science roles, research, and collaborations. Email is the fastest way to reach me.
              </p>
              <p className="status mt-6">{meta.availability}</p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href={`mailto:${meta.email}`} className="btn btn-primary max-w-full">
                  <Mail /> <span className="truncate">{meta.email}</span>
                </a>
                <CopyEmail email={meta.email} />
              </div>

              <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-8">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-arrow text-[16px]">
                      {l.label} <span className="font-normal text-muted">{l.detail}</span> <ArrowUpRight size={15} />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
