"use client";

import type { CSSProperties } from "react";

import { LoaderSizeMarginProps } from "./helpers/props";
import { createLoader, type Keyframes } from "./helpers/createLoader";
import { cssValue } from "./helpers/unitConverter";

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
  const sync = keyframes(
    `33% {transform: translateY(10px)}
  66% {transform: translateY(-10px)}
  100% {transform: translateY(0)}`,
    "sync"
  );

  const wrapper: CSSProperties = {
    display: "inherit",
    ...cssOverride,
  };

  const style = (i: number): CSSProperties => {
    return {
      backgroundColor: color,
      width: cssValue(size),
      height: cssValue(size),
      margin: cssValue(margin),
      borderRadius: "100%",
      display: "inline-block",
      animation: `${sync} ${0.6 / speedMultiplier}s ${i * 0.07}s infinite ease-in-out`,
      animationFillMode: "both",
    };
  };

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={style(1)} />
      <span style={style(2)} />
      <span style={style(3)} />
    </span>
  );
}

export default createLoader("SyncLoader", render);
