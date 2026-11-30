import { skills } from "@/data";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { TechList } from "@/components/ui/TechChip";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-page">
        <SectionHeading id="skills-title" index="03" eyebrow="Skills" title="What I" em="build with" />
        <div className="mt-10 border-t border-border md:mt-16">
          {skills.map((g) => (
            <Reveal key={g.id} className="grid gap-4 border-b border-border py-6 md:grid-cols-12 md:gap-10 md:py-10">
              <div className="md:col-span-4">
                <h3 className="font-display text-[20px] font-bold tracking-[-0.01em] text-fg">{g.label}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{g.desc}</p>
              </div>
              <div className="md:col-span-8">
                <TechList items={g.chips} label={`${g.label} skills`} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
