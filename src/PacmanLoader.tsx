"use client";

import type { CSSProperties } from "react";

import { parseLengthAndUnit, cssValue } from "./helpers/unitConverter";
import { LoaderSizeMarginProps } from "./helpers/props";
import { defineKeyframes, Keyframes } from "./helpers/keyframes";

const pacman = [
  defineKeyframes(
    "PacmanLoader-pacman-1",
    "0% {transform: rotate(0deg)} 50% {transform: rotate(-44deg)}"
  ),
  defineKeyframes(
    "PacmanLoader-pacman-2",
    "0% {transform: rotate(0deg)} 50% {transform: rotate(44deg)}"
  ),
];

const ball = defineKeyframes(
  "PacmanLoader-ball",
  `75% {opacity: 0.7}
  100% {transform: translate(var(--pacman-ball-x), var(--pacman-ball-y))}`
);

function PacmanLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 25,
  margin = 2,
  ...additionalprops
}: LoaderSizeMarginProps) {
  const { value, unit } = parseLengthAndUnit(size);

  const wrapper: CSSProperties = {
    display: "inherit",
    position: "relative",
    fontSize: ["em", "ex", "ch"].includes(unit) ? undefined : 0,
    height: `${value * 2}${unit}`,
    width: `${value * 2}${unit}`,
    ...cssOverride,
  };

  const ballDuration = 1 / speedMultiplier;
  const ballStyle = (index: number): CSSProperties => {
    const delay = (-index * ballDuration) / 4;
    return {
      "--pacman-ball-x": `${-4 * value}${unit}`,
      "--pacman-ball-y": `${-value / 4}${unit}`,
      width: `${value / 3}${unit}`,
      height: `${value / 3}${unit}`,
      backgroundColor: color,
      margin: cssValue(margin),
      borderRadius: "100%",
      transform: `translate(0, ${`${-value / 4}${unit}`})`,
      position: "absolute",
      top: `${value}${unit}`,
      left: `${value * 4}${unit}`,
      animation: `${ball.name} ${ballDuration}s ${delay}s infinite linear`,
      animationFillMode: "both",
    } as CSSProperties;
  };

  const s1 = `${cssValue(size)} solid transparent`;

  const s2 = `${cssValue(size)} solid ${color}`;

  const pacmanStyle = (i: number): CSSProperties => {
    return {
      width: 0,
      height: 0,
      borderRight: s1,
      borderTop: i === 0 ? s1 : s2,
      borderLeft: s2,
      borderBottom: i === 0 ? s2 : s1,
      borderRadius: cssValue(size),
      position: "absolute",
      animation: `${pacman[i].name} ${0.8 / speedMultiplier}s infinite ease-in-out`,
      animationFillMode: "both",
    };
  };

  const pac = pacmanStyle(0);
  const man = pacmanStyle(1);

  if (!loading) {
    return null;
  }

  return (
    <span style={wrapper} {...additionalprops}>
      <span style={pac} />
      <span style={man} />
      <span style={ballStyle(0)} />
      <span style={ballStyle(1)} />
      <span style={ballStyle(2)} />
      <span style={ballStyle(3)} />
      <Keyframes animations={[...pacman, ball]} />
    </span>
  );
}

export default PacmanLoader;
