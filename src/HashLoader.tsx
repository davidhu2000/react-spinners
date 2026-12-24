"use client";

import type { CSSProperties } from "react";

import { calculateRgba } from "./helpers/colors";
import { parseLengthAndUnit, cssValue } from "./helpers/unitConverter";
import { LoaderSizeProps } from "./helpers/props";
import { defineKeyframes, Keyframes } from "./helpers/keyframes";

const before = defineKeyframes(
  "HashLoader-before",
  `0% {width: var(--hash-thickness); box-shadow: var(--hash-lat) calc(-1 * var(--hash-offset)) currentColor, calc(-1 * var(--hash-lat)) var(--hash-offset) currentColor}
  35% {width: var(--hash-size); box-shadow: 0 calc(-1 * var(--hash-offset)) currentColor, 0 var(--hash-offset) currentColor}
  70% {width: var(--hash-thickness); box-shadow: calc(-1 * var(--hash-lat)) calc(-1 * var(--hash-offset)) currentColor, var(--hash-lat) var(--hash-offset) currentColor}
  100% {box-shadow: var(--hash-lat) calc(-1 * var(--hash-offset)) currentColor, calc(-1 * var(--hash-lat)) var(--hash-offset) currentColor}`
);

const after = defineKeyframes(
  "HashLoader-after",
  `0% {height: var(--hash-thickness); box-shadow: var(--hash-offset) var(--hash-lat) currentColor, calc(-1 * var(--hash-offset)) calc(-1 * var(--hash-lat)) currentColor}
  35% {height: var(--hash-size); box-shadow: var(--hash-offset) 0 currentColor, calc(-1 * var(--hash-offset)) 0 currentColor}
  70% {height: var(--hash-thickness); box-shadow: var(--hash-offset) calc(-1 * var(--hash-lat)) currentColor, calc(-1 * var(--hash-offset)) var(--hash-lat) currentColor}
  100% {box-shadow: var(--hash-offset) var(--hash-lat) currentColor, calc(-1 * var(--hash-offset)) calc(-1 * var(--hash-lat)) currentColor}`
);

function HashLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 50,
  ...additionalprops
}: LoaderSizeProps) {
  const { value, unit } = parseLengthAndUnit(size);

  const wrapper: CSSProperties = {
    display: "inherit",
    position: "relative",
    width: cssValue(size),
    height: cssValue(size),
    transform: "rotate(165deg)",
    ...cssOverride,
  };

  const thickness = value / 5;

  const lat = (value - thickness) / 2;

  const offset = lat - thickness;

  const style = (i: number): CSSProperties => {
    return {
      "--hash-size": cssValue(size),
      "--hash-thickness": `${thickness}px`,
      "--hash-lat": `${lat}px`,
      "--hash-offset": `${offset}px`,
      color: i === 1 ? calculateRgba(color, 0.75) : color,
      position: "absolute",
      top: "50%",
      left: "50%",
      display: "block",
      width: `${value / 5}${unit}`,
      height: `${value / 5}${unit}`,
      borderRadius: `${value / 10}${unit}`,
      transform: "translate(-50%, -50%)",
      animationFillMode: "none",
      animation: `${(i === 1 ? before : after).name} ${2 / speedMultiplier}s infinite`,
    } as CSSProperties;
  };

  if (!loading) {
    return null;
  }

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={style(1)} />
      <span style={style(2)} />
      <Keyframes animations={[before, after]} />
    </span>
  );
}

export default HashLoader;
