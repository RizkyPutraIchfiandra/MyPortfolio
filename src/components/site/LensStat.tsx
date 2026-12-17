import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import { ArrowRight, Check, FileText } from "lucide-react";
import { devProjects, figmaProjects } from "@/data/portfolio";
import { MascotNetwork } from "./MascotNetwork";

const total = figmaProjects.length + devProjects.length;
const facts = [
  `${figmaProjects.length} UI/UX designs in Figma`,
  `${devProjects.length} web & mobile apps built`,
  "1 client launch — 205 guests served",
];
const LENS_R = 130;
const ZOOM = 1.2;

export function LensStat() {
  const stageRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const raf = useRef(0);
  const active = useRef(false);
  const placed = useRef(false);
  const target = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });

  const apply = () => {
    raf.current = 0;
    const stage = stageRef.current;
    const lens = lensRef.current;
    const copy = copyRef.current;
    if (!stage || !lens || !copy) return;
    const r = stage.getBoundingClientRect();
    const w = r.width;
    const h = r.height;
    cur.current.x += (target.current.x - cur.current.x) * 0.16;
    cur.current.y += (target.current.y - cur.current.y) * 0.16;
    const { x, y } = cur.current;
    lens.style.transform = `translate3d(${x - LENS_R}px, ${y - LENS_R}px, 0)`;
    copy.style.transform = `translate(-50%, -50%) translate(${ZOOM * (w / 2 - x)}px, ${ZOOM * (h / 2 - y)}px) scale(${ZOOM})`;
    const settled = Math.abs(target.current.x - x) < 0.05 && Math.abs(target.current.y - y) < 0.05;
    if (active.current || !settled) raf.current = requestAnimationFrame(apply);
  };

  const kick = () => {
    if (!raf.current) raf.current = requestAnimationFrame(apply);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onEnter = () => {
    active.current = true;
    stageRef.current?.classList.add("is-on");
    kick();
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    target.current.x = Math.max(0, Math.min(r.width, e.clientX - r.left));
    target.current.y = Math.max(0, Math.min(r.height, e.clientY - r.top));
    if (!placed.current) {
      cur.current = { ...target.current };
      placed.current = true;
    }
    active.current = true;
    stage.classList.add("is-on");
    kick();
  };

  const onLeave = () => {
    active.current = false;
    stageRef.current?.classList.remove("is-on");
  };

  return (
    <section className="price" aria-labelledby="lens-title">
      <div className="price__halo" aria-hidden="true" />
      <MascotNetwork variant="lens-left" />
      <MascotNetwork variant="lens-right" />
      <div className="wrap price__in">
        <h2 className="price__eyebrow rv" id="lens-title">
          {total} project nyata — dari file Figma sampai aplikasi yang dipakai orang.
        </h2>

        <div
          className="price__stage"
          ref={stageRef}
          onPointerEnter={onEnter}
          onPointerLeave={onLeave}
          onPointerMove={onMove}
        >
          <p className="price__num" aria-hidden="true">
            {total}
          </p>
          <span className="price__sub">projects shipped so far</span>
          <span className="sr-only">{total} projects shipped so far</span>
          <div className="lens" ref={lensRef} aria-hidden="true">
            <p className="lens__num" ref={copyRef}>
              {total}
            </p>
          </div>
        </div>

        <ul className="price__facts rv">
          {facts.map((f) => (
            <li key={f}>
              <Check aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <div className="price__cta rv">
          <a className="btn btn--light btn--lg" href="#projects">
            See all work <ArrowRight className="btn__arw" />
          </a>
          <a
            className="btn btn--glass btn--lg"
            href="/CV-Rizky-Putra-Ichfiandra.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <FileText /> Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
