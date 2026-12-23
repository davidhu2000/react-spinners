"use client";

import type { CSSProperties } from "react";

import { createAnimation, Keyframes } from "./helpers/animation";
import { LoaderSizeProps } from "./helpers/props";
import { cssValue } from "./helpers/unitConverter";

// Each square follows [step, column, row] waypoints over 12 steps on a 4 × 3 grid.
// Motion inspired by https://codepen.io/tomad8/pen/VwaPOXR
// prettier-ignore
const paths = [
  [[0, 0, 0], [1, 0, 1], [12, 0, 1]],
  [[0, 0, 1], [1, 0, 2], [2, 1, 2], [3, 1, 1], [10, 1, 1], [11, 1, 0], [12, 0, 0]],
  [[0, 1, 1], [2, 1, 1], [3, 1, 0], [4, 2, 0], [5, 2, 1], [8, 2, 1], [9, 2, 2], [10, 1, 2], [11, 1, 1], [12, 1, 1]],
  [[0, 2, 1], [4, 2, 1], [5, 2, 2], [6, 3, 2], [7, 3, 1], [12, 3, 1]],
  [[0, 3, 1], [6, 3, 1], [7, 3, 0], [8, 2, 0], [9, 2, 1], [12, 2, 1]],
];

const slides = paths.map((path, index) =>
  createAnimation(
    "SlidingSquaresLoader",
    path
      .map(
        ([step, x, y]) =>
          `${(step / 12) * 100}% { transform: translate(${x * 100}%, ${y * 100}%) scale(0.86) }`
      )
      .join(" "),
    `slide-${index}`
  )
);

function SlidingSquaresLoader({
  loading = true,
  color = "#000000",
  speedMultiplier = 1,
  cssOverride = {},
  size = 80,
  ...additionalprops
}: LoaderSizeProps) {
  if (!loading) {
    return null;
  }

  const wrapper: CSSProperties = {
    display: "inline-block",
    position: "relative",
    width: cssValue(size),
    aspectRatio: "4 / 3",
    ...cssOverride,
  };

  const square: CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "25%",
    aspectRatio: "1",
    borderRadius: "8%",
    backgroundColor: color,
  };

  return (
    <>
      <span style={wrapper} {...additionalprops}>
        {slides.map((slide) => (
          <span
            key={slide.name}
            style={{
              ...square,
              animation: `${slide.name} ${2.4 / speedMultiplier}s ease-in-out infinite`,
            }}
          />
        ))}
      </span>
      <Keyframes animations={slides} />
    </>
  );
}

export default SlidingSquaresLoader;
