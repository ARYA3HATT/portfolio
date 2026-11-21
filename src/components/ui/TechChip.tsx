import { getIconPath } from "@/lib/techIcons";
import { BrandIcon } from "@/components/icons";

export function TechChip({ name }: { name: string }) {
  const path = getIconPath(name);
  return (
    <li className="chip">
      {path && <BrandIcon path={path} size={13} />}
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
