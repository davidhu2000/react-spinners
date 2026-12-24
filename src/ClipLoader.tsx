"use client";

import type { CSSProperties } from "react";

import { cssValue } from "./helpers/unitConverter";
import { LoaderSizeProps } from "./helpers/props";
import { defineKeyframes, Keyframes } from "./helpers/keyframes";

const clip = defineKeyframes(
  "ClipLoader-clip",
  "0% {transform: rotate(0deg) scale(1)} 50% {transform: rotate(180deg) scale(0.8)} 100% {transform: rotate(360deg) scale(1)}"
);

function ClipLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 35,
  ...additionalprops
}: LoaderSizeProps) {
  const style: CSSProperties = {
    background: "transparent !important",
    width: cssValue(size),
    height: cssValue(size),
    borderRadius: "100%",
    border: "2px solid",
    borderTopColor: color,
    borderBottomColor: "transparent",
    borderLeftColor: color,
    borderRightColor: color,
    display: "inline-block",
    animation: `${clip.name} ${0.75 / speedMultiplier}s 0s infinite linear`,
    animationFillMode: "both",
    ...cssOverride,
  };

  if (!loading) {
    return null;
  }

  return (
    <span style={style} {...additionalprops}>
      {additionalprops.children}
      <Keyframes animations={[clip]} />
    </span>
  );
}

export default ClipLoader;
