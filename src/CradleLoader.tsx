"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

// The outer balls take turns: the left one lands at 25%, and the right one swings out and back.
const left = defineKeyframes(
  "CradleLoader-left",
  "0%, 100% { transform: rotate(30deg); animation-timing-function: ease-in } 25%, 75% { transform: rotate(0deg); animation-timing-function: ease-out }"
);

const right = defineKeyframes(
  "CradleLoader-right",
  "0%, 25%, 75%, 100% { transform: rotate(0deg); animation-timing-function: ease-out } 50% { transform: rotate(-30deg); animation-timing-function: ease-in }"
);

const balls = [{ x: 20, swing: left }, { x: 35 }, { x: 50 }, { x: 65 }, { x: 80, swing: right }];

function CradleLoader({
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

  const style = (x: number, swing?: { name: string }): CSSProperties | undefined =>
    swing && {
      transformOrigin: `${x}px 4px`,
      animation: `${swing.name} ${1.2 / speedMultiplier}s infinite`,
    };

  return (
    <span style={wrapper} {...additionalprops}>
      <svg
        viewBox="-14 2 128 64"
        style={{ display: "block", width: "100%", height: "100%" }}
        fill={color}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {balls.map(({ x, swing }) => (
          <g key={x} style={style(x, swing)}>
            <path d={`M${x} 4V50`} />
            <circle cx={x} cy="56" r="7" />
          </g>
        ))}
      </svg>
      <Keyframes animations={[left, right]} />
    </span>
  );
}

export default CradleLoader;
