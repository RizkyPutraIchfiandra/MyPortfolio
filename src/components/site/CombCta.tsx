import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { ArrowRight, Mail } from "lucide-react";

const COLORS = ["#4db8ff", "#a98cff", "#3ddb93", "#f6bd3f", "#ff836f", "#43e0c9"];
const ROWS = 8;
const COLS = 14;

type Face = "plain" | "dot" | "arc" | "wink" | "line" | "smile" | "wide";

const FACES: Face[] = ["plain", "dot", "arc", "wink", "line", "smile", "wide", "dot"];

// Deterministic pseudo-random so the layout is varied but stable between renders.
function hash(r: number, c: number) {
  const x = Math.sin(r * 127.1 + c * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function faceOf(r: number, c: number): Face {
  return FACES[Math.floor(hash(r, c) * FACES.length)];
}

export function CombCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const combRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = sectionRef.current;
    const comb = combRef.current;
    if (!sec || !comb) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let raf = 0;
    let visible = true;
    let active = false;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      raf = 0;
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;
      comb.style.setProperty("--look-x", cx.toFixed(4));
      comb.style.setProperty("--look-y", cy.toFixed(4));
      const settled = Math.abs(tx - cx) < 0.001 && Math.abs(ty - cy) < 0.001;
      if (!settled || active) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf && visible && !reduce.matches) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = sec.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      active = true;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      active = false;
      kick();
    };
    const onReduce = () => {
      if (reduce.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
        comb.style.setProperty("--look-x", "0");
        comb.style.setProperty("--look-y", "0");
      }
    };

    sec.addEventListener("pointermove", onMove, { passive: true });
    sec.addEventListener("pointerleave", onLeave);
    reduce.addEventListener("change", onReduce);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        comb.classList.toggle("is-paused", !visible);
        if (visible) kick();
      },
      { rootMargin: "80px 0px" },
    );
    io.observe(comb);

    return () => {
      cancelAnimationFrame(raf);
      sec.removeEventListener("pointermove", onMove);
      sec.removeEventListener("pointerleave", onLeave);
      reduce.removeEventListener("change", onReduce);
      io.disconnect();
    };
  }, []);

  return (
    <section className="cta" ref={sectionRef} aria-labelledby="cta-title">
      <div className="cta__comb" ref={combRef} aria-hidden="true">
        <div className="comb">
          {Array.from({ length: ROWS }, (_, r) => (
            <div className="comb__row" key={r}>
              {Array.from({ length: COLS }, (_, c) => {
                const h1 = hash(r + 11, c + 7);
                const h2 = hash(r * 3 + 5, c * 5 + 2);
                const face = faceOf(r, c);
                return (
                  <span
                    key={c}
                    className={`cell cell--${face}`}
                    style={
                      {
                        "--c": COLORS[(r * 2 + c * 3 + (r % 2) * 2) % COLORS.length],
                        "--bd": `${-(h1 * 6).toFixed(2)}s`,
                        "--bdur": `${(5.2 + h2 * 3.2).toFixed(2)}s`,
                        "--blink": `${-(h1 * 9).toFixed(2)}s`,
                        "--blinkdur": `${(4.2 + h2 * 3).toFixed(2)}s`,
                        "--lk": `${(3.5 + h1 * 3).toFixed(2)}px`,
                        "--lk2": `${(2.5 + h2 * 2.5).toFixed(2)}px`,
                      } as CSSProperties
                    }
                  >
                    {face !== "plain" && (
                      <span className="cell__eyes">
                        <i />
                        <i />
                        {face === "smile" && <u />}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="cta__veil" aria-hidden="true" />

      <div className="cta__in rv">
        <span className="eyebrow" style={{ color: "var(--tx2)" }}>
          Siap mulai?
        </span>
        <h2 className="cta__title" id="cta-title">
          Punya ide? Mari kita bikin jadi nyata.
        </h2>
        <p>Ceritakan produk, brand, atau side project anehmu. Biasanya saya balas dalam 24 jam.</p>
        <div className="cta__btns">
          <a className="btn btn--light btn--lg" href="#contact">
            Start a project <ArrowRight className="btn__arw" />
          </a>
          <a className="btn btn--glass btn--lg" href="mailto:putrarizky0206@gmail.com">
            <Mail /> Email me
          </a>
        </div>
      </div>
    </section>
  );
}
