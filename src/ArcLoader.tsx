"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

const rotate = defineKeyframes("ArcLoader-rotate", "100% { transform: rotate(360deg) }");

// The circle is about 126 long. The arc grows from its start, then shrinks toward its end.
const stretch = defineKeyframes(
  "ArcLoader-stretch",
  "0% { stroke-dasharray: 1 126; stroke-dashoffset: 0 } 50% { stroke-dasharray: 90 126; stroke-dashoffset: -35 } 100% { stroke-dasharray: 90 126; stroke-dashoffset: -125 }"
);

function ArcLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 50,
  ...additionalprops
}: LoaderSizeProps) {
  if (!loading) {
    return null;
  }

  const wrapper: CSSProperties = {
    display: "inline-block",
    position: "relative",
    width: cssValue(size),
    height: cssValue(size),
    ...cssOverride,
  };

  const svg: CSSProperties = {
    display: "block",
    width: "100%",
    height: "100%",
    animation: `${rotate.name} ${2 / speedMultiplier}s linear infinite`,
  };

  const arc: CSSProperties = {
    animation: `${stretch.name} ${1.5 / speedMultiplier}s ease-in-out infinite`,
  };

  return (
    <span style={wrapper} {...additionalprops}>
      <svg viewBox="3 3 44 44" style={svg} aria-hidden="true">
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          style={arc}
        />
      </svg>
      <Keyframes animations={[rotate, stretch]} />
    </span>
  );
}

export default ArcLoader;
