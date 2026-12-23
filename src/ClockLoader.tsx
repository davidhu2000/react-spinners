"use client";

import type { CSSProperties } from "react";

import { parseLengthAndUnit } from "./helpers/unitConverter";
import { LoaderSizeProps } from "./helpers/props";
import { createLoader, type Keyframes } from "./helpers/createLoader";

function render(
  {
    color = "#000000",
    speedMultiplier = 1,
    cssOverride = {},
    size = 50,
    ...additionalprops
  }: LoaderSizeProps,
  keyframes: Keyframes
) {
  const rotate = keyframes("100% { transform: rotate(360deg) }", "rotate");

  const { value, unit } = parseLengthAndUnit(size);

  const wrapper: CSSProperties = {
    display: "inherit",
    position: "relative",
    width: `${value}${unit}`,
    height: `${value}${unit}`,
    backgroundColor: "transparent",
    boxShadow: `inset 0px 0px 0px 2px ${color}`,
    borderRadius: "50%",
    ...cssOverride,
  };

  const minute: CSSProperties = {
    position: "absolute",
    backgroundColor: color,
    width: `${value / 3}px`,
    height: "2px",
    top: `${value / 2 - 1}px`,
    left: `${value / 2 - 1}px`,
    transformOrigin: "1px 1px",
    animation: `${rotate} ${8 / speedMultiplier}s linear infinite`,
  };

  const hour: CSSProperties = {
    position: "absolute",
    backgroundColor: color,
    width: `${value / 2.4}px`,
    height: "2px",
    top: `${value / 2 - 1}px`,
    left: `${value / 2 - 1}px`,
    transformOrigin: "1px 1px",
    animation: `${rotate} ${2 / speedMultiplier}s linear infinite`,
  };

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={hour} />
      <span style={minute} />
    </span>
  );
}

export default createLoader("ClockLoader", render);
