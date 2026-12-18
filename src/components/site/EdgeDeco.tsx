import type { CSSProperties } from "react";
import { Blob, type BlobColor, type BlobShape } from "./Blob";

type Variant = "hero" | "price" | "about" | "cap" | "work" | "edu" | "faq" | "contact";
type PlaneShape = "dart" | "jet" | "glider";

interface BotDeco {
  kind: "bot";
  side: "l" | "r";
  top: string;
  size: number;
  shape: BlobShape;
  color: BlobColor;
  eyes?: "v" | "h";
  delay?: number;
  tilt?: number;
}

interface PlaneDeco {
  kind: "plane";
  side: "l" | "r";
  top: string;
  dur?: number;
  delay?: number;
  flip?: boolean;
  dx?: number;
  shape?: PlaneShape;
}

type Deco = BotDeco | PlaneDeco;

const decos: Record<Variant, Deco[]> = {
  hero: [
    { kind: "plane", side: "l", top: "5%", dur: 13 },
    {
      kind: "bot",
      side: "l",
      top: "13%",
      size: 34,
      shape: "galet",
      color: "purple",
      tilt: -6,
      delay: 0.2,
    },
    {
      kind: "bot",
      side: "r",
      top: "5%",
      size: 32,
      shape: "squircle",
      color: "teal",
      eyes: "h",
      tilt: 8,
      delay: 0.4,
    },
    { kind: "plane", side: "r", top: "12%", dur: 15, flip: true },
  ],
  price: [
    { kind: "plane", side: "l", top: "8%", dur: 12 },
    {
      kind: "bot",
      side: "l",
      top: "17%",
      size: 32,
      shape: "squircle",
      color: "green",
      eyes: "h",
      delay: 0.3,
    },
    {
      kind: "bot",
      side: "r",
      top: "7%",
      size: 34,
      shape: "nuage",
      color: "blue",
      eyes: "h",
      tilt: 8,
      delay: 0.6,
    },
    { kind: "plane", side: "r", top: "16%", dur: 14, flip: true },
  ],
  about: [
    { kind: "plane", side: "l", top: "6%", dur: 13 },
    {
      kind: "bot",
      side: "l",
      top: "15%",
      size: 36,
      shape: "nuage",
      color: "purple",
      tilt: -8,
      delay: 0.2,
    },
    {
      kind: "bot",
      side: "r",
      top: "6%",
      size: 32,
      shape: "squircle",
      color: "green",
      eyes: "h",
      tilt: 10,
      delay: 0.5,
    },
    { kind: "plane", side: "r", top: "14%", dur: 15, flip: true },
  ],
  cap: [
    { kind: "plane", side: "l", top: "6%", dur: 12 },
    { kind: "bot", side: "l", top: "14%", size: 34, shape: "galet", color: "blue", eyes: "h" },
    { kind: "bot", side: "r", top: "6%", size: 36, shape: "nuage", color: "purple", delay: 0.4 },
    { kind: "plane", side: "r", top: "14%", dur: 14, flip: true },
  ],
  work: [
    { kind: "plane", side: "l", top: "4%", dur: 14 },
    { kind: "bot", side: "l", top: "12%", size: 36, shape: "nuage", color: "orange" },
    {
      kind: "bot",
      side: "r",
      top: "4%",
      size: 32,
      shape: "galet",
      color: "purple",
      eyes: "h",
      tilt: 8,
      delay: 0.5,
    },
    { kind: "plane", side: "r", top: "11%", dur: 16, flip: true },
  ],
  edu: [
    { kind: "plane", side: "l", top: "8%", dur: 12 },
    { kind: "bot", side: "l", top: "18%", size: 32, shape: "galet", color: "green", eyes: "h" },
    { kind: "bot", side: "r", top: "8%", size: 34, shape: "nuage", color: "orange", delay: 0.4 },
    { kind: "plane", side: "r", top: "17%", dur: 14, flip: true },
  ],
  faq: [
    { kind: "plane", side: "l", top: "7%", dur: 12 },
    {
      kind: "bot",
      side: "l",
      top: "18%",
      size: 32,
      shape: "galet",
      color: "purple",
      eyes: "h",
      delay: 0.4,
    },
    { kind: "bot", side: "r", top: "7%", size: 34, shape: "nuage", color: "orange" },
    { kind: "plane", side: "r", top: "19%", dur: 14, flip: true },
  ],
  contact: [
    { kind: "plane", side: "l", top: "6%", dur: 13 },
    { kind: "bot", side: "l", top: "15%", size: 34, shape: "galet", color: "blue", eyes: "h" },
    { kind: "bot", side: "r", top: "5%", size: 32, shape: "nuage", color: "purple", delay: 0.4 },
    { kind: "plane", side: "r", top: "13%", dur: 15, flip: true },
  ],
};

const planeShapes: Record<PlaneShape, [string, string, string]> = {
  dart: ["M2 14 38 2 26 32 19 19Z", "M19 19 38 2", "M19 19 26 32"],
  jet: ["M3 9 39 16 9 29 14 18Z", "M14 18 39 16", "M14 18 9 29"],
  glider: ["M4 6 37 11 24 31 17 19Z", "M17 19 37 11", "M17 19 24 31"],
};

const planeOrder: PlaneShape[] = ["dart", "glider", "jet"];
const toneOrder = ["#f7f3ea", "#e9e3ff", "#dcf7ef"];
const trailPaths = [
  "M3 38 C 20 36 30 30 38 20 S 58 6 80 8",
  "M2 28 C 20 30 34 25 46 17 S 64 5 82 10",
];

export function EdgeDeco({ variant }: { variant: Variant }) {
  let planeIndex = 0;
  return (
    <div className="edeco" aria-hidden="true">
      {decos[variant].map((d, i) => {
        const pos: CSSProperties = {
          top: d.top,
          [d.side === "l" ? "left" : "right"]: "var(--edge-anchor)",
        };
        if (d.kind === "bot") {
          return (
            <span key={i} className="edeco__bot" style={{ ...pos, rotate: `${d.tilt ?? 0}deg` }}>
              <Blob size={d.size} shape={d.shape} color={d.color} eyes={d.eyes} delay={d.delay} />
            </span>
          );
        }
        const n = planeIndex++;
        const shape = d.shape ?? planeOrder[n % planeOrder.length];
        const [body, fold1, fold2] = planeShapes[shape];
        const size = 27 + (n % 3) * 5;
        const rot = d.side === "l" ? -(8 + (n % 3) * 8) : 8 + (n % 3) * 8;
        return (
          <span
            key={i}
            className={`edeco__fly ${d.flip ? "is-flip" : ""}`}
            style={
              {
                ...pos,
                "--dur": `${d.dur ?? 14}s`,
                "--dd": `${d.delay ?? -(n % 5) * 1.7}s`,
                "--dx": `${d.dx ?? (d.side === "l" ? 38 : -38)}px`,
              } as CSSProperties
            }
          >
            <svg className="edeco__trail" viewBox="0 0 84 44" fill="none">
              <path d={trailPaths[n % trailPaths.length]} />
            </svg>
            <svg
              className="edeco__plane"
              viewBox="0 0 40 34"
              style={{ "--pw": `${size}px`, "--rot": `${rot}deg` } as CSSProperties}
            >
              <path d={body} fill={toneOrder[n % toneOrder.length]} />
              <path d={fold1} stroke="#0f141e" strokeWidth="1.4" strokeOpacity=".35" />
              <path d={fold2} stroke="#0f141e" strokeWidth="1.2" strokeOpacity=".2" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
