import type { CSSProperties } from "react";

const items = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Figma",
  "Python",
  "PostgreSQL",
  "Supabase",
  "Framer Motion",
  "Node.js",
];

const accents = ["lilac", "green", "amber", "blue", "coral", "mint"];

const group = (key: string) => (
  <div className="marq__group" key={key}>
    {items.map((t, i) => (
      <span
        className="marq__item"
        key={t}
        style={{ "--a": `var(--${accents[i % accents.length]})` } as CSSProperties}
      >
        <i className="marq__face" aria-hidden="true" />
        {t}
      </span>
    ))}
  </div>
);

export function Marquee() {
  return (
    <div className="marq" aria-label={`Technologies: ${items.join(", ")}`}>
      <div className="marq__track" aria-hidden="true">
        {group("a")}
        {group("b")}
        {group("c")}
        {group("d")}
      </div>
    </div>
  );
}
