"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

const dots = 8;

const fade = defineKeyframes(
  "DotRingLoader-fade",
  "0% { opacity: 1; transform: scale(1) } 100% { opacity: 0.2; transform: scale(0.6) }"
);

function DotRingLoader({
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

  const arm = (i: number): CSSProperties => ({
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    transform: `rotate(${(i * 360) / dots}deg)`,
  });

  // Negative delays start every dot partway through, so the ring is complete from the first frame.
  const dot = (i: number): CSSProperties => ({
    position: "absolute",
    top: 0,
    left: "41%",
    width: "18%",
    height: "18%",
    borderRadius: "100%",
    backgroundColor: color,
    animation: `${fade.name} ${1 / speedMultiplier}s ${(i / dots - 1) / speedMultiplier}s linear infinite`,
  });

  return (
    <span style={wrapper} {...additionalprops}>
      {[...Array(dots)].map((_, i) => (
        <span key={i} style={arm(i)}>
          <span style={dot(i)} />
        </span>
      ))}
      <Keyframes animations={[fade]} />
    </span>
  );
}

export default DotRingLoader;
