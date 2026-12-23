"use client";

import type { CSSProperties } from "react";

import { cssValue, parseLengthAndUnit } from "./helpers/unitConverter";
import { LoaderSizeMarginProps } from "./helpers/props";
import { createAnimation, useAnimations } from "./helpers/animation";

const grid = createAnimation(
  "GridLoader",
  "0% {transform: scale(1)} 50% {transform: scale(0.5); opacity: 0.7} 100% {transform: scale(1); opacity: 1}",
  "grid"
);

// Keep the staggered timing identical on the server and during hydration.
const offsets = [0.36, 0.07, 0.82, 0.51, 0.93, 0.18, 0.65, 0.26, 0.74];

function GridLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 15,
  margin = 2,
  ...additionalprops
}: LoaderSizeMarginProps) {
  useAnimations(loading, grid);

  const sizeWithUnit = parseLengthAndUnit(size);
  const marginWithUnit = parseLengthAndUnit(margin);

  const width =
    parseFloat(sizeWithUnit.value.toString()) * 3 + parseFloat(marginWithUnit.value.toString()) * 6;

  const wrapper: CSSProperties = {
    width: `${width}${sizeWithUnit.unit}`,
    fontSize: 0,
    display: "inline-block",
    ...cssOverride,
  };

  const style = (offset: number): CSSProperties => {
    return {
      display: "inline-block",
      backgroundColor: color,
      width: `${cssValue(size)}`,
      height: `${cssValue(size)}`,
      margin: cssValue(margin),
      borderRadius: "100%",
      animationFillMode: "both",
      animation: `${grid.name} ${(offset + 0.6) / speedMultiplier}s ${offset - 0.2}s infinite ease`,
    };
  };

  if (!loading) {
    return null;
  }

  return (
    <span
      style={wrapper}
      {...additionalprops}
      ref={(node) => {
        if (node) {
          node.style.setProperty("width", `${width}${sizeWithUnit.unit}`, "important");
        }
      }}
    >
      {offsets.map((offset) => (
        <span key={offset} style={style(offset)} />
      ))}
    </span>
  );
}

export default GridLoader;
