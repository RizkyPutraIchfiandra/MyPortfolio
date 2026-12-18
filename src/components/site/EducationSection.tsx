import type { CSSProperties } from "react";
import { education } from "@/data/portfolio";
import { Blob, type BlobColor, type BlobShape } from "./Blob";
import { EdgeDeco } from "./EdgeDeco";

const accents = ["lilac", "amber", "mint"];
const mascots: { shape: BlobShape; color: BlobColor }[] = [
  { shape: "nuage", color: "orange" },
  { shape: "galet", color: "purple" },
  { shape: "squircle", color: "teal" },
];

export function EducationSection() {
  return (
    <section className="sec" id="education" aria-labelledby="edu-title">
      <EdgeDeco variant="edu" />
      <div className="wrap">
        <header className="sechead rv">
          <span className="eyebrow">Pendidikan</span>
          <h2 id="edu-title">
            Tempat belajar <em>kerajinan ini.</em>
          </h2>
          <p className="lead">
            {education.length} chapters — dari pertama kali buka code editor sampai sekarang.
          </p>
        </header>

        <div className="edu-grid">
          {education.map((e, i) => (
            <article
              key={e.institution}
              className={`edu rv ${e.isCurrent ? "edu--now" : ""}`}
              style={
                {
                  "--acc": `var(--${accents[i % accents.length]})`,
                  transitionDelay: `${i * 0.08}s`,
                } as CSSProperties
              }
            >
              <div className="edu__head">
                <span className="edu__who">
                  <Blob
                    size={30}
                    shape={mascots[i % mascots.length].shape}
                    color={mascots[i % mascots.length].color}
                    delay={i * 0.4}
                  />
                  {e.level.split("·")[0].trim()}
                </span>
                <span className="edu__pills">
                  <span className="edu__pill">{e.period}</span>
                  <span className="edu__pill edu__pill--dark">
                    <i aria-hidden="true" />
                    {e.isCurrent ? "Aktif" : "Lulus"}
                  </span>
                </span>
              </div>
              <div className="edu__body">
                <h3>{e.institution}</h3>
                <span className="edu__meta">{e.level}</span>
                <span className="edu__focus">↳ {e.focus}</span>
                <p>{e.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
