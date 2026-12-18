import type { CSSProperties } from "react";
import { Blob, type BlobColor, type BlobShape } from "./Blob";

type Variant = "hero" | "price" | "about" | "cap" | "work" | "edu" | "process" | "faq" | "contact";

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
}

type Deco = BotDeco | PlaneDeco;

const decos: Record<Variant, Deco[]> = {
  hero: [
    { kind: "plane", side: "l", top: "3%", dur: 13, dx: 34 },
    {
      kind: "bot",
      side: "l",
      top: "6%",
      size: 40,
      shape: "galet",
      color: "purple",
      tilt: -6,
      delay: 0.2,
    },
    {
      kind: "bot",
      side: "r",
      top: "5%",
      size: 34,
      shape: "squircle",
      color: "teal",
      eyes: "h",
      tilt: 8,
      delay: 0.4,
    },
    { kind: "plane", side: "r", top: "9%", dur: 11, flip: true, dx: -28, delay: -3 },
    { kind: "bot", side: "l", top: "54%", size: 46, shape: "nuage", color: "orange", delay: 0.5 },
    {
      kind: "bot",
      side: "r",
      top: "60%",
      size: 30,
      shape: "carre",
      color: "green",
      eyes: "h",
      tilt: 10,
      delay: 0.9,
    },
    { kind: "plane", side: "l", top: "76%", dur: 14, dx: 30, delay: -5 },
    {
      kind: "bot",
      side: "r",
      top: "80%",
      size: 42,
      shape: "galet",
      color: "blue",
      tilt: -8,
      delay: 0.3,
    },
    { kind: "plane", side: "r", top: "87%", dur: 12, flip: true, dx: -26, delay: -2 },
  ],
  price: [
    { kind: "plane", side: "l", top: "6%", dur: 11, dx: 28 },
    { kind: "plane", side: "r", top: "8%", dur: 13, flip: true, dx: -30, delay: -4 },
    {
      kind: "bot",
      side: "l",
      top: "18%",
      size: 34,
      shape: "nuage",
      color: "blue",
      eyes: "h",
      tilt: 10,
    },
    {
      kind: "bot",
      side: "r",
      top: "22%",
      size: 40,
      shape: "galet",
      color: "purple",
      tilt: -8,
      delay: 0.6,
    },
    {
      kind: "bot",
      side: "l",
      top: "70%",
      size: 28,
      shape: "squircle",
      color: "green",
      tilt: -5,
      delay: 0.3,
    },
    {
      kind: "bot",
      side: "r",
      top: "76%",
      size: 36,
      shape: "carre",
      color: "orange",
      eyes: "h",
      tilt: 7,
      delay: 0.7,
    },
    { kind: "plane", side: "l", top: "88%", dur: 12, dx: 26, delay: -3 },
  ],
  about: [
    { kind: "plane", side: "l", top: "4%", dur: 12, dx: 30 },
    { kind: "bot", side: "l", top: "7%", size: 42, shape: "nuage", color: "purple", tilt: -8 },
    {
      kind: "bot",
      side: "r",
      top: "7%",
      size: 32,
      shape: "squircle",
      color: "green",
      eyes: "h",
      tilt: 10,
      delay: 0.5,
    },
    { kind: "plane", side: "r", top: "11%", dur: 13, flip: true, dx: -28, delay: -2 },
    {
      kind: "bot",
      side: "r",
      top: "46%",
      size: 46,
      shape: "galet",
      color: "orange",
      tilt: 8,
      delay: 0.4,
    },
    { kind: "plane", side: "l", top: "50%", dur: 14, dx: 32, delay: -5 },
    {
      kind: "bot",
      side: "l",
      top: "64%",
      size: 34,
      shape: "carre",
      color: "blue",
      eyes: "h",
      tilt: -6,
      delay: 0.8,
    },
    {
      kind: "bot",
      side: "r",
      top: "72%",
      size: 28,
      shape: "nuage",
      color: "teal",
      tilt: 6,
      delay: 0.2,
    },
    { kind: "plane", side: "r", top: "82%", dur: 11, flip: true, dx: -26, delay: -3 },
    {
      kind: "bot",
      side: "l",
      top: "86%",
      size: 38,
      shape: "galet",
      color: "green",
      tilt: 7,
      delay: 0.6,
    },
  ],
  cap: [
    { kind: "plane", side: "l", top: "3%", dur: 12, dx: 28 },
    { kind: "bot", side: "l", top: "7%", size: 36, shape: "galet", color: "blue", eyes: "h" },
    { kind: "bot", side: "r", top: "5%", size: 42, shape: "nuage", color: "purple", delay: 0.4 },
    { kind: "plane", side: "r", top: "10%", dur: 13, flip: true, dx: -28, delay: -3 },
    { kind: "bot", side: "l", top: "70%", size: 30, shape: "carre", color: "orange", tilt: 8 },
    { kind: "plane", side: "l", top: "78%", dur: 14, dx: 30, delay: -4 },
    {
      kind: "bot",
      side: "r",
      top: "72%",
      size: 40,
      shape: "squircle",
      color: "teal",
      eyes: "h",
      tilt: -7,
      delay: 0.7,
    },
    { kind: "plane", side: "r", top: "84%", dur: 11, flip: true, dx: -26, delay: -2 },
  ],
  work: [
    { kind: "plane", side: "l", top: "2%", dur: 14, dx: 32 },
    { kind: "bot", side: "l", top: "6%", size: 40, shape: "nuage", color: "orange" },
    {
      kind: "bot",
      side: "r",
      top: "4%",
      size: 34,
      shape: "galet",
      color: "purple",
      eyes: "h",
      tilt: 8,
      delay: 0.5,
    },
    { kind: "plane", side: "r", top: "8%", dur: 12, flip: true, dx: -28, delay: -2 },
    {
      kind: "bot",
      side: "r",
      top: "30%",
      size: 46,
      shape: "squircle",
      color: "teal",
      tilt: -6,
      delay: 0.3,
    },
    { kind: "plane", side: "l", top: "34%", dur: 13, dx: 30, delay: -5 },
    {
      kind: "bot",
      side: "l",
      top: "56%",
      size: 32,
      shape: "carre",
      color: "blue",
      eyes: "h",
      tilt: 8,
      delay: 0.8,
    },
    { kind: "plane", side: "r", top: "62%", dur: 15, flip: true, dx: -30, delay: -4 },
    {
      kind: "bot",
      side: "r",
      top: "84%",
      size: 42,
      shape: "nuage",
      color: "green",
      tilt: -8,
      delay: 0.2,
    },
    { kind: "plane", side: "l", top: "88%", dur: 12, dx: 26, delay: -3 },
  ],
  edu: [
    { kind: "plane", side: "l", top: "4%", dur: 12, dx: 28 },
    { kind: "bot", side: "l", top: "8%", size: 34, shape: "galet", color: "green", eyes: "h" },
    { kind: "bot", side: "r", top: "6%", size: 40, shape: "nuage", color: "orange", delay: 0.4 },
    { kind: "plane", side: "r", top: "10%", dur: 13, flip: true, dx: -26, delay: -3 },
    { kind: "bot", side: "r", top: "76%", size: 30, shape: "squircle", color: "purple", tilt: 7 },
    { kind: "plane", side: "l", top: "82%", dur: 14, dx: 30, delay: -5 },
  ],
  process: [
    { kind: "plane", side: "l", top: "2%", dur: 14, dx: 32 },
    { kind: "bot", side: "l", top: "6%", size: 40, shape: "nuage", color: "purple" },
    {
      kind: "bot",
      side: "r",
      top: "4%",
      size: 34,
      shape: "squircle",
      color: "teal",
      eyes: "h",
      tilt: 8,
      delay: 0.5,
    },
    { kind: "plane", side: "r", top: "8%", dur: 12, flip: true, dx: -28, delay: -2 },
    {
      kind: "bot",
      side: "r",
      top: "42%",
      size: 44,
      shape: "galet",
      color: "orange",
      tilt: -7,
      delay: 0.3,
    },
    { kind: "plane", side: "l", top: "46%", dur: 13, dx: 30, delay: -4 },
    {
      kind: "bot",
      side: "l",
      top: "68%",
      size: 32,
      shape: "carre",
      color: "blue",
      eyes: "h",
      tilt: 8,
      delay: 0.7,
    },
    { kind: "plane", side: "r", top: "74%", dur: 15, flip: true, dx: -28, delay: -3 },
    { kind: "bot", side: "r", top: "90%", size: 38, shape: "nuage", color: "green", delay: 0.4 },
  ],
  faq: [
    { kind: "plane", side: "l", top: "8%", dur: 11, dx: 26 },
    { kind: "bot", side: "r", top: "12%", size: 38, shape: "nuage", color: "orange" },
    {
      kind: "bot",
      side: "l",
      top: "70%",
      size: 30,
      shape: "galet",
      color: "purple",
      eyes: "h",
      delay: 0.4,
    },
    { kind: "plane", side: "r", top: "74%", dur: 12, flip: true, dx: -26, delay: -2 },
  ],
  contact: [
    { kind: "plane", side: "l", top: "3%", dur: 13, dx: 30 },
    { kind: "bot", side: "l", top: "7%", size: 40, shape: "galet", color: "blue", eyes: "h" },
    { kind: "bot", side: "r", top: "5%", size: 34, shape: "nuage", color: "purple", delay: 0.4 },
    { kind: "plane", side: "r", top: "9%", dur: 12, flip: true, dx: -28, delay: -3 },
    { kind: "bot", side: "l", top: "66%", size: 32, shape: "squircle", color: "teal", delay: 0.6 },
    { kind: "plane", side: "r", top: "76%", dur: 14, flip: true, dx: -26, delay: -4 },
    {
      kind: "bot",
      side: "r",
      top: "84%",
      size: 38,
      shape: "carre",
      color: "orange",
      eyes: "h",
      tilt: -8,
      delay: 0.2,
    },
  ],
};

export function EdgeDeco({ variant }: { variant: Variant }) {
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
        return (
          <span
            key={i}
            className={`edeco__fly ${d.flip ? "is-flip" : ""}`}
            style={
              {
                ...pos,
                "--dur": `${d.dur ?? 12}s`,
                "--dd": `${d.delay ?? 0}s`,
                "--dx": `${d.dx ?? (d.side === "l" ? 28 : -28)}px`,
              } as CSSProperties
            }
          >
            <svg className="edeco__trail" viewBox="0 0 84 44" fill="none">
              <path d="M3 38 C 20 36 30 30 38 20 S 58 6 80 8" />
            </svg>
            <svg className="edeco__plane" viewBox="0 0 40 34">
              <path d="M2 14 38 2 26 32 19 19Z" fill="#f7f3ea" />
              <path d="M19 19 38 2" stroke="#0f141e" strokeWidth="1.4" strokeOpacity=".35" />
              <path d="M19 19 26 32" stroke="#0f141e" strokeWidth="1.2" strokeOpacity=".2" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
