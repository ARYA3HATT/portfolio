import { about, openTo } from "@/data";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  const [lede, ...rest] = about.bio;
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SectionHeading id="about-title" index="02" eyebrow="About" title="Who I" em="am" />
          </div>
        </div>

        <div className="md:col-span-8">
          <Reveal>
            <p className="text-[19px] leading-[1.6] text-fg md:text-[23px]">{lede}</p>
            <div className="mt-5 space-y-4 text-[16px] leading-[1.75] text-fg-2 md:mt-6 md:space-y-5 md:text-[17px]">
              {rest.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <blockquote className="mt-10 border-l-2 border-accent pl-5">
              <p className="font-display text-[20px] font-semibold leading-snug tracking-[-0.01em] text-fg md:text-[22px]">
                {about.approach}
              </p>
            </blockquote>
          </Reveal>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 md:mt-14 md:gap-12">
            <Reveal>
              <h3 className="label mb-5">Open to</h3>
              <ul className="space-y-5">
                {openTo.map((o) => (
                  <li key={o.title}>
                    <p className="font-medium text-fg">{o.title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{o.desc}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="label mb-5">Currently exploring</h3>
              <ul className="flex flex-wrap gap-2">
                {about.exploring.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
