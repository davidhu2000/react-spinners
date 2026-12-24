"use client";

import type { CSSProperties } from "react";

import { cssValue } from "./helpers/unitConverter";
import { LoaderSizeProps } from "./helpers/props";
import { defineKeyframes, Keyframes } from "./helpers/keyframes";

const skew = defineKeyframes(
  "SkewLoader-skew",
  "25% {transform: perspective(100px) rotateX(180deg) rotateY(0)} 50% {transform: perspective(100px) rotateX(180deg) rotateY(180deg)} 75% {transform: perspective(100px) rotateX(0) rotateY(180deg)} 100% {transform: perspective(100px) rotateX(0) rotateY(0)}"
);

function SkewLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 20,
  ...additionalprops
}: LoaderSizeProps) {
  const style: CSSProperties = {
    width: "0",
    height: "0",
    borderLeft: `${cssValue(size)} solid transparent`,
    borderRight: `${cssValue(size)} solid transparent`,
    borderBottom: `${cssValue(size)} solid ${color}`,
    display: "inline-block",
    animation: `${skew.name} ${3 / speedMultiplier}s 0s infinite cubic-bezier(0.09, 0.57, 0.49, 0.9)`,
    animationFillMode: "both",
    ...cssOverride,
  };

  if (!loading) {
    return null;
  }

  return (
    <span style={style} {...additionalprops}>
      {additionalprops.children}
      <Keyframes animations={[skew]} />
    </span>
  );
}

export default SkewLoader;
