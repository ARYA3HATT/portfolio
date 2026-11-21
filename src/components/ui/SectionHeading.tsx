import Reveal from "./Reveal";

/** "01 — Selected work" eyebrow + two-tone title. `em` is the softer trailing word(s). */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  em,
  id,
}: {
  index: string;
  eyebrow: string;
  title: string;
  em: string;
  id?: string;
}) {
  return (
    <Reveal>
      <p className="eyebrow">
        {index} — {eyebrow}
      </p>
      <h2 id={id} aria-label={`${title} ${em}`} className="section-title mt-4">
        {title}{" "}
        <em>{em}</em>
      </h2>
    </Reveal>
  );
}
