"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

const bounce = defineKeyframes(
  "BouncingBallLoader-bounce",
  "85% { transform: translateY(44px) } 100% { transform: translateY(49px) scale(1.35, 0.65) }"
);

const shadow = defineKeyframes(
  "BouncingBallLoader-shadow",
  "0% { transform: scale(0.4); opacity: 0.15 } 100% { transform: scale(1); opacity: 0.4 }"
);

function BouncingBallLoader({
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

  // Falls for one cycle, then plays in reverse to rise again.
  const animate = (name: string): string =>
    `${name} ${0.5 / speedMultiplier}s cubic-bezier(0.5, 0.05, 1, 0.5) infinite alternate`;

  return (
    <span style={wrapper} {...additionalprops}>
      <svg
        viewBox="0 0 80 80"
        style={{ display: "block", width: "100%", height: "100%" }}
        fill={color}
        aria-hidden="true"
      >
        <ellipse
          cx="40"
          cy="76"
          rx="20"
          ry="3"
          style={{ transformOrigin: "40px 76px", animation: animate(shadow.name) }}
        />
        <circle
          cx="40"
          cy="16"
          r="14"
          style={{ transformOrigin: "40px 16px", animation: animate(bounce.name) }}
        />
      </svg>
      <Keyframes animations={[bounce, shadow]} />
    </span>
  );
}

export default BouncingBallLoader;
