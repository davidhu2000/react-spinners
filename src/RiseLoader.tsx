"use client";

import type { CSSProperties } from "react";

import { cssValue } from "./helpers/unitConverter";
import { LoaderSizeMarginProps } from "./helpers/props";
import { createAnimation, Keyframes } from "./helpers/animation";

const even = createAnimation(
  "RiseLoader",
  `0% {transform: scale(1.1)}
    25% {transform: translateY(calc(-1 * var(--rise-distance)))}
    50% {transform: scale(0.4)}
    75% {transform: translateY(var(--rise-distance))}
    100% {transform: translateY(0) scale(1.0)}`,
  "even"
);

const odd = createAnimation(
  "RiseLoader",
  `0% {transform: scale(0.4)}
    25% {transform: translateY(var(--rise-distance))}
    50% {transform: scale(1.1)}
    75% {transform: translateY(calc(-1 * var(--rise-distance)))}
    100% {transform: translateY(0) scale(0.75)}`,
  "odd"
);

function RiseLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 15,
  margin = 2,
  ...additionalprops
}: LoaderSizeMarginProps) {
  const wrapper = {
    "--rise-distance": cssValue(size),
    display: "inherit",
    ...cssOverride,
  } as CSSProperties;

  const style = (i: number): CSSProperties => {
    return {
      backgroundColor: color,
      width: cssValue(size),
      height: cssValue(size),
      margin: cssValue(margin),
      borderRadius: "100%",
      display: "inline-block",
      animation: `${(i % 2 === 0 ? even : odd).name} ${1 / speedMultiplier}s 0s infinite cubic-bezier(0.15, 0.46, 0.9, 0.6)`,
      animationFillMode: "both",
    };
  };

  if (!loading) {
    return null;
  }

  return (
    <>
      <span style={wrapper} {...additionalprops}>
        <span style={style(1)} />
        <span style={style(2)} />
        <span style={style(3)} />
        <span style={style(4)} />
        <span style={style(5)} />
      </span>
      <Keyframes animations={[even, odd]} />
    </>
  );
}

export default RiseLoader;
