"use client";

import type { CSSProperties } from "react";

import { defineKeyframes, Keyframes } from "./helpers/keyframes";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

const rotate = defineKeyframes("TailLoader-rotate", "100% { transform: rotate(360deg) }");

// Cuts the middle out of the disc.
const ringMask = "radial-gradient(farthest-side, transparent 78%, #000 80%)";

function TailLoader({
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

  const tail: CSSProperties = {
    display: "block",
    width: "100%",
    height: "100%",
    borderRadius: "100%",
    background: `conic-gradient(transparent 10%, ${color})`,
    WebkitMask: ringMask,
    mask: ringMask,
    animation: `${rotate.name} ${1 / speedMultiplier}s linear infinite`,
  };

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={tail} />
      <Keyframes animations={[rotate]} />
    </span>
  );
}

export default TailLoader;
