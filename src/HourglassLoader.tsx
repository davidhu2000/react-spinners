"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

// The sand drains, then the glass flips so that the full half is on top again.
const flip = defineKeyframes(
  "HourglassLoader-flip",
  "0%, 75% { transform: rotate(0deg) } 100% { transform: rotate(180deg) }"
);

const drain = defineKeyframes(
  "HourglassLoader-drain",
  "0% { transform: scale(1) } 70%, 100% { transform: scale(0) }"
);

const fill = defineKeyframes(
  "HourglassLoader-fill",
  "0% { transform: scale(0) } 70%, 100% { transform: scale(1) }"
);

function HourglassLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 60,
  ...additionalprops
}: LoaderSizeProps) {
  if (!loading) {
    return null;
  }

  const wrapper: CSSProperties = {
    display: "inline-block",
    width: cssValue(size),
    aspectRatio: "1",
    ...cssOverride,
  };

  const animate = (name: string, timing: string): string =>
    `${name} ${2.4 / speedMultiplier}s ${timing} infinite`;

  return (
    <span style={wrapper} {...additionalprops}>
      <svg
        viewBox="-12 -2 84 84"
        style={{ display: "block", width: "100%", height: "100%" }}
        aria-hidden="true"
      >
        <g style={{ transformOrigin: "30px 40px", animation: animate(flip.name, "ease-in-out") }}>
          <path
            d="M16 7H44C43 28 30 32 30 40C30 32 17 28 16 7Z"
            fill={color}
            style={{ transformOrigin: "30px 40px", animation: animate(drain.name, "linear") }}
          />
          <path
            d="M16 73H44C43 52 30 48 30 40C30 48 17 52 16 73Z"
            fill={color}
            style={{ transformOrigin: "30px 73px", animation: animate(fill.name, "linear") }}
          />
          <path
            d="M10 5H50M10 75H50M15 5C15 28 30 32 30 40C30 48 15 52 15 75M45 5C45 28 30 32 30 40C30 48 45 52 45 75"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </svg>
      <Keyframes animations={[flip, drain, fill]} />
    </span>
  );
}

export default HourglassLoader;
