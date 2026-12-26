"use client";

import type { CSSProperties } from "react";

import { cssValue, parseLengthAndUnit } from "./helpers/unitConverter";
import { LengthType, LoaderHeightWidthRadiusProps } from "./helpers/props";
import { defineKeyframes, Keyframes } from "./helpers/keyframes";

const fade = defineKeyframes("FadeLoader-fade", "50% {opacity: 0.3} 100% {opacity: 1}");

function FadeLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 60,
  height,
  width,
  radius,
  margin,
  ...additionalprops
}: LoaderHeightWidthRadiusProps & { size?: LengthType }) {
  const { value: sizeValue, unit } = parseLengthAndUnit(size);
  const scale = sizeValue / 60;
  const barMargin = margin ?? `${2 * scale}${unit}`;
  const radiusValue = parseLengthAndUnit(barMargin).value + 18 * scale;
  const quarter = radiusValue / 2 + radiusValue / 5.5;

  const wrapper: CSSProperties = {
    display: "inherit",
    position: "relative",
    fontSize: "0",
    top: `${radiusValue}${unit}`,
    left: `${radiusValue}${unit}`,
    width: `${radiusValue * 3}${unit}`,
    height: `${radiusValue * 3}${unit}`,
    ...cssOverride,
  };

  const style = (i: number): CSSProperties => {
    return {
      position: "absolute",
      width: cssValue(width ?? `${5 * scale}${unit}`),
      height: cssValue(height ?? `${15 * scale}${unit}`),
      margin: cssValue(barMargin),
      backgroundColor: color,
      borderRadius: cssValue(radius ?? `${2 * scale}${unit}`),
      transition: "2s",
      animationFillMode: "both",
      animation: `${fade.name} ${1.2 / speedMultiplier}s ${i * 0.12}s infinite ease-in-out`,
    };
  };

  const a: CSSProperties = {
    ...style(1),
    top: `${radiusValue}${unit}`,
    left: "0",
  };
  const b: CSSProperties = {
    ...style(2),
    top: `${quarter}${unit}`,
    left: `${quarter}${unit}`,
    transform: "rotate(-45deg)",
  };
  const c: CSSProperties = {
    ...style(3),
    top: "0",
    left: `${radiusValue}${unit}`,
    transform: "rotate(90deg)",
  };
  const d: CSSProperties = {
    ...style(4),
    top: `${-1 * quarter}${unit}`,
    left: `${quarter}${unit}`,
    transform: "rotate(45deg)",
  };
  const e: CSSProperties = {
    ...style(5),
    top: `${-1 * radiusValue}${unit}`,
    left: "0",
  };
  const f: CSSProperties = {
    ...style(6),
    top: `${-1 * quarter}${unit}`,
    left: `${-1 * quarter}${unit}`,
    transform: "rotate(-45deg)",
  };
  const g: CSSProperties = {
    ...style(7),
    top: "0",
    left: `${-1 * radiusValue}${unit}`,
    transform: "rotate(90deg)",
  };
  const h: CSSProperties = {
    ...style(8),
    top: `${quarter}${unit}`,
    left: `${-1 * quarter}${unit}`,
    transform: "rotate(45deg)",
  };

  if (!loading) {
    return null;
  }

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={a} />
      <span style={b} />
      <span style={c} />
      <span style={d} />
      <span style={e} />
      <span style={f} />
      <span style={g} />
      <span style={h} />
      <Keyframes animations={[fade]} />
    </span>
  );
}

export default FadeLoader;
