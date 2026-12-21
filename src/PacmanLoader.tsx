"use client";

import * as React from "react";

import { parseLengthAndUnit, cssValue } from "./helpers/unitConverter";
import { LoaderSizeMarginProps } from "./helpers/props";
import { keyframes } from "./helpers/animation";
import { useAnimations } from "./helpers/SpinnersProvider";

const pacman = [
  keyframes(
    "PacmanLoader",
    "0% {transform: rotate(0deg)} 50% {transform: rotate(-44deg)}",
    "pacman-1"
  ),
  keyframes(
    "PacmanLoader",
    "0% {transform: rotate(0deg)} 50% {transform: rotate(44deg)}",
    "pacman-2"
  ),
];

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

  const wrapper: React.CSSProperties = {
    display: "inherit",
    position: "relative",
    fontSize: ["em", "ex", "ch"].includes(unit) ? undefined : 0,
    height: `${value * 2}${unit}`,
    width: `${value * 2}${unit}`,
    ...cssOverride,
  };

  const ball = keyframes(
    "PacmanLoader",
    `75% {opacity: 0.7}
    100% {transform: translate(${`${-4 * value}${unit}`}, ${`${-value / 4}${unit}`})}`,
    "ball"
  );

  const ballDuration = 1 / speedMultiplier;
  const ballStyle = (index: number): React.CSSProperties => {
    const delay = (-index * ballDuration) / 4;
    return {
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
    };
  };

  const s1 = `${cssValue(size)} solid transparent`;

  const s2 = `${cssValue(size)} solid ${color}`;

  const pacmanStyle = (i: number): React.CSSProperties => {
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

  useAnimations(loading, ...pacman, ball);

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
    </span>
  );
}

export default PacmanLoader;
