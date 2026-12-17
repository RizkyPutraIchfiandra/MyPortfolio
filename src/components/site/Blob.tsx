import type { CSSProperties } from "react";

export type BlobShape = "nuage" | "galet" | "squircle" | "carre" | "losange" | "pentagone";
export type BlobColor = "orange" | "blue" | "green" | "purple" | "indigo" | "teal";

interface BlobProps {
  shape?: BlobShape;
  color?: BlobColor;
  eyes?: "v" | "h";
  size?: number | string;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

export function Blob({
  shape = "nuage",
  color = "orange",
  eyes = "v",
  size = 44,
  delay = 0,
  className = "",
  style,
}: BlobProps) {
  return (
    <span
      aria-hidden="true"
      className={`blob blob--${shape} blob--${color} blob--${eyes} ${className}`}
      style={
        {
          "--sz": typeof size === "number" ? `${size}px` : size,
          "--bd": `${delay}s`,
          ...style,
        } as CSSProperties
      }
    />
  );
}
