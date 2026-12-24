"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

// A figure eight that crosses itself in the middle.
const loop =
  "M50 25C62 8 72 5 78 5A20 20 0 0 1 78 45C72 45 62 42 50 25C38 8 28 5 22 5A20 20 0 0 0 22 45C28 45 38 42 50 25Z";

const travel = defineKeyframes("InfinityLoader-travel", "100% { stroke-dashoffset: -100 }");

function InfinityLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 80,
  ...additionalprops
}: LoaderSizeProps) {
  if (!loading) {
    return null;
  }

  const wrapper: CSSProperties = {
    display: "inline-block",
    width: cssValue(size),
    aspectRatio: "2",
    ...cssOverride,
  };

  const line: CSSProperties = {
    animation: `${travel.name} ${1.6 / speedMultiplier}s linear infinite`,
  };

  return (
    <span style={wrapper} {...additionalprops}>
      <svg
        viewBox="-2 -1 104 52"
        style={{ display: "block", width: "100%", height: "100%" }}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d={loop} opacity="0.2" />
        <path d={loop} pathLength="100" strokeDasharray="30 70" style={line} />
      </svg>
      <Keyframes animations={[travel]} />
    </span>
  );
}

export default InfinityLoader;
