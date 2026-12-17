import { useEffect, useRef } from "react";

const BEAMS = [
  { x: 0.16, w: 0.1, c: "94,234,212", speed: 0.012, tilt: -0.22 },
  { x: 0.48, w: 0.16, c: "184,165,255", speed: 0.009, tilt: 0.06 },
  { x: 0.82, w: 0.12, c: "91,194,255", speed: 0.014, tilt: 0.24 },
  { x: 0.66, w: 0.07, c: "245,198,99", speed: 0.02, tilt: -0.1 },
];

export function Beam() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      raf = 0;
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const b of BEAMS) {
        const x = ((b.x + t * b.speed) % 1.3) * w;
        const bw = b.w * w;
        ctx.save();
        ctx.translate(x, 0);
        ctx.rotate(b.tilt);
        const g = ctx.createLinearGradient(-bw, 0, bw, 0);
        g.addColorStop(0, `rgba(${b.c},0)`);
        g.addColorStop(0.5, `rgba(${b.c},0.14)`);
        g.addColorStop(1, `rgba(${b.c},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(-bw, -h * 0.2, bw * 2, h * 1.4);
        ctx.restore();
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!raf && !reduce.matches && visible && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const onResize = () => {
      resize();
      ctx.clearRect(0, 0, w, h);
    };
    const onVis = () => (document.hidden ? stop() : start());
    const onReduce = () => {
      if (reduce.matches) {
        stop();
        ctx.clearRect(0, 0, w, h);
      } else start();
    };

    resize();
    start();
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "100px 0px" },
    );
    io.observe(canvas);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    reduce.addEventListener("change", onReduce);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return <canvas ref={ref} className="hero__beam" aria-hidden="true" />;
}
