import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { ArrowUpRight, Code2, ExternalLink, Figma, Github, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

const accents = ["lilac", "green", "blue", "amber", "coral", "mint"];

function hostOf(p: Project) {
  const url = p.link || p.repo || "";
  if (!url) return "local project";
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isFigma = project.tags?.includes("Figma");
  const preview = project.link || project.repo;
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article
      className="pcard pmodal__card"
      onPointerMove={onMove}
      style={{ "--acc": `var(--${accents[index % accents.length]})` } as CSSProperties}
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
            <a href={preview} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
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
}

export function ProjectGallery({ items, offset = 0 }: { items: Project[]; offset?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
    document.documentElement.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [active]);

  const current = active === null ? null : items[active];

  return (
    <>
      <ul className="plist">
        {items.map((project, i) => {
          const isFigma = project.tags?.includes("Figma");
          return (
            <li
              key={`${project.title}-${project.course ?? ""}`}
              className="prow rv"
              style={
                {
                  "--acc": `var(--${accents[(i + offset) % accents.length]})`,
                  transitionDelay: `${Math.min(i, 4) * 0.03}s`,
                } as CSSProperties
              }
            >
              <button type="button" className="prow__btn" onClick={() => setActive(i)}>
                <span
                  className={`prow__thumb ${project.imageFit === "contain" ? "prow__thumb--contain" : ""}`}
                  style={project.imageBg ? { background: project.imageBg } : undefined}
                >
                  <img src={project.image} alt="" loading="lazy" />
                </span>
                <span className="prow__main">
                  <b>{project.title}</b>
                  <span>
                    {isFigma ? (
                      <Figma size={11} aria-hidden="true" />
                    ) : (
                      <Code2 size={11} aria-hidden="true" />
                    )}
                    {project.course ?? (isFigma ? "Design" : "Development")} ·{" "}
                    {project.team ? "Team" : "Solo"}
                  </span>
                </span>
                <span className="prow__tags">
                  {project.tags?.slice(0, 3).map((tag) => (
                    <span className="ptag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="prow__go" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="pmodal"
        aria-label={current ? `${current.title} details` : "Project details"}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {current && (
          <>
            <button
              type="button"
              className="pmodal__x"
              aria-label="Close project details"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={18} aria-hidden="true" />
            </button>
            <ProjectCard project={current} index={active! + offset} />
          </>
        )}
      </dialog>
    </>
  );
}
