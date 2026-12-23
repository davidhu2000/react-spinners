"use client";

import type { CSSProperties } from "react";

import { cssValue } from "./helpers/unitConverter";
import { LoaderSizeMarginProps } from "./helpers/props";
import { createLoader, type Keyframes } from "./helpers/createLoader";

function render(
  {
    color = "#000000",
    speedMultiplier = 1,
    cssOverride = {},
    size = 15,
    margin = 2,
    ...additionalprops
  }: LoaderSizeMarginProps,
  keyframes: Keyframes
) {
  const wrapper = {
    "--rise-distance": cssValue(size),
    display: "inherit",
    ...cssOverride,
  } as CSSProperties;

  const even = keyframes(
    `0% {transform: scale(1.1)}
    25% {transform: translateY(calc(-1 * var(--rise-distance)))}
    50% {transform: scale(0.4)}
    75% {transform: translateY(var(--rise-distance))}
    100% {transform: translateY(0) scale(1.0)}`,
    "even"
  );

  const odd = keyframes(
    `0% {transform: scale(0.4)}
    25% {transform: translateY(var(--rise-distance))}
    50% {transform: scale(1.1)}
    75% {transform: translateY(calc(-1 * var(--rise-distance)))}
    100% {transform: translateY(0) scale(0.75)}`,
    "odd"
  );

  const style = (i: number): CSSProperties => {
    return {
      backgroundColor: color,
      width: cssValue(size),
      height: cssValue(size),
      margin: cssValue(margin),
      borderRadius: "100%",
      display: "inline-block",
      animation: `${i % 2 === 0 ? even : odd} ${1 / speedMultiplier}s 0s infinite cubic-bezier(0.15, 0.46, 0.9, 0.6)`,
      animationFillMode: "both",
    };
  };

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={style(1)} />
      <span style={style(2)} />
      <span style={style(3)} />
      <span style={style(4)} />
      <span style={style(5)} />
    </span>
  );
}

export default createLoader("RiseLoader", render);
