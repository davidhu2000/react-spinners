"use client";

import type { CSSProperties } from "react";

import { calculateRgba } from "./helpers/colors";
import { parseLengthAndUnit, cssValue } from "./helpers/unitConverter";
import { LoaderSizeProps } from "./helpers/props";
import { createAnimation, Keyframes } from "./helpers/animation";

const getAnimationId = (color: string, size: number | string): string => {
  const value = `${color}-${size}`;
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }

  return Math.abs(hash).toString(36);
};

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

  const animationId = getAnimationId(color, size);

  const before = createAnimation(
    "HashLoader",
    `0% {width: ${thickness}px; box-shadow: ${lat}px ${-offset}px currentColor, ${-lat}px ${offset}px currentColor}
    35% {width: ${cssValue(size)}; box-shadow: 0 ${-offset}px currentColor, 0 ${offset}px currentColor}
    70% {width: ${thickness}px; box-shadow: ${-lat}px ${-offset}px currentColor, ${lat}px ${offset}px currentColor}
    100% {box-shadow: ${lat}px ${-offset}px currentColor, ${-lat}px ${offset}px currentColor}`,
    `before-${animationId}`
  );

  const after = createAnimation(
    "HashLoader",
    `0% {height: ${thickness}px; box-shadow: ${offset}px ${lat}px currentColor, ${-offset}px ${-lat}px currentColor}
    35% {height: ${cssValue(size)}; box-shadow: ${offset}px 0 currentColor, ${-offset}px 0 currentColor}
    70% {height: ${thickness}px; box-shadow: ${offset}px ${-lat}px currentColor, ${-offset}px ${lat}px currentColor}
    100% {box-shadow: ${offset}px ${lat}px currentColor, ${-offset}px ${-lat}px currentColor}`,
    `after-${animationId}`
  );

  const style = (i: number): CSSProperties => {
    return {
      position: "absolute",
      color: i === 1 ? calculateRgba(color, 0.75) : color,
      top: "50%",
      left: "50%",
      display: "block",
      width: `${value / 5}${unit}`,
      height: `${value / 5}${unit}`,
      borderRadius: `${value / 10}${unit}`,
      transform: "translate(-50%, -50%)",
      animationFillMode: "none",
      animation: `${(i === 1 ? before : after).name} ${2 / speedMultiplier}s infinite`,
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
      </span>
      <Keyframes animations={[before, after]} />
    </>
  );
}

export default HashLoader;
