import type { CSSProperties } from "react";
import { Blob, type BlobColor, type BlobShape } from "./Blob";

interface NetNode {
  x: number;
  y: number;
  size: number;
  shape: BlobShape;
  color: BlobColor;
  label: string;
  main?: boolean;
}

type Edge = [number, number, number?];

const configs = {
  "hero-left": {
    nodes: [
      { x: 58, y: 48, size: 48, shape: "nuage", color: "purple", label: "Figma" },
      { x: 192, y: 34, size: 32, shape: "squircle", color: "teal", label: "React" },
      { x: 204, y: 146, size: 56, shape: "galet", color: "orange", label: "UI/UX", main: true },
      { x: 86, y: 176, size: 40, shape: "squircle", color: "blue", label: "TypeScript" },
      { x: 140, y: 268, size: 30, shape: "carre", color: "green", label: "Ship it" },
    ],
    edges: [
      [0, 1, 8],
      [1, 2, -14],
      [2, 3, 10],
      [3, 4, -8],
    ],
  },
  "hero-right": {
    nodes: [
      { x: 200, y: 42, size: 46, shape: "galet", color: "teal", label: "Next.js" },
      { x: 72, y: 66, size: 34, shape: "squircle", color: "indigo", label: "AI / ML" },
      { x: 82, y: 178, size: 52, shape: "nuage", color: "blue", label: "Motion", main: true },
      { x: 196, y: 214, size: 38, shape: "carre", color: "purple", label: "Deploy" },
      { x: 120, y: 280, size: 28, shape: "squircle", color: "green", label: "Live" },
    ],
    edges: [
      [0, 1, 12],
      [1, 2, -10],
      [2, 3, 10],
      [3, 4, -10],
    ],
  },
  "lens-left": {
    nodes: [
      { x: 66, y: 52, size: 42, shape: "squircle", color: "purple", label: "Design" },
      { x: 194, y: 96, size: 54, shape: "nuage", color: "blue", label: "Code", main: true },
      { x: 76, y: 190, size: 34, shape: "carre", color: "green", label: "Test" },
      { x: 178, y: 258, size: 40, shape: "galet", color: "orange", label: "Ship" },
    ],
    edges: [
      [0, 1, -12],
      [1, 2, 10],
      [1, 3, -10],
    ],
  },
  "lens-right": {
    nodes: [
      { x: 190, y: 58, size: 44, shape: "galet", color: "teal", label: "React" },
      { x: 72, y: 112, size: 52, shape: "squircle", color: "orange", label: "AI", main: true },
      { x: 190, y: 206, size: 36, shape: "nuage", color: "indigo", label: "Figma" },
      { x: 78, y: 262, size: 38, shape: "carre", color: "green", label: "Launch" },
    ],
    edges: [
      [0, 1, -12],
      [1, 2, 8],
      [1, 3, -10],
    ],
  },
  about: {
    nodes: [
      { x: 58, y: 58, size: 44, shape: "nuage", color: "purple", label: "build" },
      { x: 184, y: 42, size: 34, shape: "squircle", color: "teal", label: "break" },
      { x: 154, y: 138, size: 48, shape: "galet", color: "orange", label: "ship", main: true },
    ],
    edges: [
      [0, 1, 8],
      [1, 2, -10],
      [0, 2, 12],
    ],
  },
} satisfies Record<string, { nodes: NetNode[]; edges: Edge[] }>;

export type NetVariant = keyof typeof configs;

const sparkColors = ["#b8a5ff", "#4ade9a", "#5bc2ff", "#f5c663", "#ff9885", "#5eead4"];

function pathFor(a: NetNode, b: NetNode, bend: number) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const cx = (a.x + b.x) / 2 - (dy / len) * bend;
  const cy = (a.y + b.y) / 2 + (dx / len) * bend;
  return {
    d: `M${a.x} ${a.y}Q${cx} ${cy} ${b.x} ${b.y}`,
    mx: (a.x + 2 * cx + b.x) / 4,
    my: (a.y + 2 * cy + b.y) / 4,
  };
}

export function MascotNetwork({ variant }: { variant: NetVariant }) {
  const cfg = configs[variant];
  return (
    <div className={`mnet mnet--${variant}`} aria-hidden="true">
      <svg className="mnet__lines" viewBox="0 0 260 300" fill="none">
        {cfg.edges.map(([ai, bi, bend = 10], i) => {
          const p = pathFor(cfg.nodes[ai], cfg.nodes[bi], bend);
          return (
            <g key={i}>
              <path className="mnet__line" d={p.d} style={{ animationDelay: `${i * -0.5}s` }} />
              <circle
                className="mnet__spark"
                cx={p.mx}
                cy={p.my}
                r={2.6}
                fill={sparkColors[i % sparkColors.length]}
                style={{ animationDelay: `${i * -0.7}s` }}
              />
            </g>
          );
        })}
      </svg>
      {cfg.nodes.map((n, i) => (
        <span
          key={i}
          className={`mnet__node ${n.main ? "mnet__node--main" : ""}`}
          style={
            {
              left: n.x,
              top: n.y,
              width: n.size,
              height: n.size,
            } as CSSProperties
          }
        >
          <Blob shape={n.shape} color={n.color} size={n.size} delay={i * 0.45} />
          <span className="mnet__label">{n.label}</span>
        </span>
      ))}
    </div>
  );
}
