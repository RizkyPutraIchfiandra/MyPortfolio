import type { CSSProperties, PointerEvent } from "react";
import { ArrowUpRight, Code2, ExternalLink, Figma, Github } from "lucide-react";
import type { Project } from "@/data/portfolio";

const accents = ["lilac", "green", "blue", "amber", "coral", "mint"];

function hostOf(p: Project) {
  const url = p.link || p.repo || "";
  if (!url) return "local project";
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
}

export function ProjectGallery({ items, offset = 0 }: { items: Project[]; offset?: number }) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div className="pgrid">
      {items.map((project, i) => {
        const isFigma = project.tags?.includes("Figma");
        const preview = project.link || project.repo;
        return (
          <article
            key={`${project.title}-${project.course ?? ""}`}
            className="pcard rv"
            onPointerMove={onMove}
            style={
              {
                "--acc": `var(--${accents[(i + offset) % accents.length]})`,
                transitionDelay: `${Math.min(i, 3) * 0.05}s`,
              } as CSSProperties
            }
          >
            <div
              className={`pcard__frame ${project.imageFit === "contain" ? "pcard__frame--contain" : ""}`}
              style={project.imageBg ? { background: project.imageBg } : undefined}
            >
              <div className="pcard__bar">
                <i />
                <i />
                <i />
                <span className="pcard__url">{hostOf(project)}</span>
              </div>
              <div className="pcard__shot">
                {preview ? (
                  <a
                    href={preview}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                  >
                    <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
                  </a>
                ) : (
                  <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
                )}
              </div>
            </div>

            <div className="pcard__body">
              <div className="pcard__meta">
                {isFigma ? (
                  <Figma size={12} aria-hidden="true" />
                ) : (
                  <Code2 size={12} aria-hidden="true" />
                )}
                <b>{project.course ?? (isFigma ? "Design" : "Development")}</b>
                <span>· {project.team ? "Team" : "Solo"}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              {project.tags && project.tags.length > 0 && (
                <div className="pcard__tags">
                  {project.tags.map((tag) => (
                    <span className="ptag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="pcard__foot">
                {project.link && (
                  <a
                    className="btn btn--ink btn--sm"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {isFigma ? (
                      <>
                        <Figma aria-hidden="true" /> Open Figma <ExternalLink aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Live site <ArrowUpRight className="btn__arw" />
                      </>
                    )}
                  </a>
                )}
                {project.repo && (
                  <a
                    className="btn btn--paper btn--sm"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github aria-hidden="true" /> GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
