"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

const rotate = defineKeyframes("DualRingLoader-rotate", "100% { transform: rotate(360deg) }");

function DualRingLoader({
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

  const ring = (inset: string, seconds: number, direction: string): CSSProperties => ({
    position: "absolute",
    top: inset,
    right: inset,
    bottom: inset,
    left: inset,
    border: "3px solid transparent",
    borderTopColor: color,
    borderBottomColor: color,
    borderRadius: "100%",
    animation: `${rotate.name} ${seconds / speedMultiplier}s linear infinite ${direction}`,
  });

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={ring("0", 1.5, "normal")} />
      <span style={ring("22%", 1, "reverse")} />
      <Keyframes animations={[rotate]} />
    </span>
  );
}

export default DualRingLoader;
