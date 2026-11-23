import { getIconId } from "@/lib/techIcons";
import { spriteHref } from "@/lib/techSprite";

export function TechChip({ name }: { name: string }) {
  const icon = getIconId(name);
  return (
    <li className="chip">
      {icon && (
        <svg width="13" height="13" fill="currentColor" aria-hidden="true" focusable="false">
          <use href={`${spriteHref}#${icon}`} />
        </svg>
      )}
      {name}
    </li>
  );
}

export function TechList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5 md:gap-2" aria-label={label}>
      {items.map((t) => (
        <TechChip key={t} name={t} />
      ))}
    </ul>
  );
}
