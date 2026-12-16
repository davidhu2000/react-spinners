import * as React from "react";
import { render } from "@testing-library/react";

import BounceLoader from "../src/BounceLoader";
import PacmanLoader from "../src/PacmanLoader";

describe("loader startup", () => {
  it.each([1, 2])("applies the first bounce frame before its delay at speed %s", (speed) => {
    const { getByTestId } = render(<BounceLoader speedMultiplier={speed} data-testid="loader" />);
    const firstBounce = getByTestId("loader").firstElementChild as HTMLElement;

    expect(firstBounce.style.animation).toBe(
      `react-spinners-BounceLoader-bounce ${2.1 / speed}s ${1 / speed}s infinite ease-in-out both`
    );
  });

  it.each([1, 2])("starts the four Pacman pellets a quarter cycle apart at speed %s", (speed) => {
    const { getByTestId } = render(<PacmanLoader speedMultiplier={speed} data-testid="loader" />);
    const pellets = Array.from(getByTestId("loader").children).slice(2) as HTMLElement[];

    expect(pellets.map((pellet) => pellet.style.animation)).toEqual([
      `react-spinners-PacmanLoader-ball ${1 / speed}s 0s infinite linear`,
      `react-spinners-PacmanLoader-ball ${1 / speed}s ${-1 / speed / 4}s infinite linear`,
      `react-spinners-PacmanLoader-ball ${1 / speed}s ${-1 / speed / 2}s infinite linear`,
      `react-spinners-PacmanLoader-ball ${1 / speed}s ${-3 / speed / 4}s infinite linear`,
    ]);
  });
});
