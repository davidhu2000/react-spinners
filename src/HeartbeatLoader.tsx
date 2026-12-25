"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

const pulse = "M2 29H28L36 15L48 49L60 7L68 29H98";

const travel = defineKeyframes(
  "HeartbeatLoader-travel",
  "0% { stroke-dashoffset: 30 } 100% { stroke-dashoffset: -102 }"
);

function HeartbeatLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 100,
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
    animation: `${travel.name} ${1.5 / speedMultiplier}s linear infinite`,
  };

  return (
    <span style={wrapper} {...additionalprops}>
      <svg
        viewBox="-2 2 104 52"
        style={{ display: "block", width: "100%", height: "100%" }}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={pulse} opacity="0.2" />
        <path d={pulse} pathLength="100" strokeDasharray="28 172" style={line} />
      </svg>
      <Keyframes animations={[travel]} />
    </span>
  );
}

export default HeartbeatLoader;
