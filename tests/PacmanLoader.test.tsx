import * as React from "react";
import { render, screen } from "@testing-library/react";

import PacmanLoader from "../src/PacmanLoader";

describe("PacmanLoader", () => {
  it.each([
    ["1.5em", "3em"],
    ["1.5ex", "3ex"],
    ["1.5ch", "3ch"],
  ])("inherits the font size for %s", (size, expected) => {
    render(<PacmanLoader size={size} data-testid="loader" />);

    const loader = screen.getByTestId("loader");
    expect(loader.style.fontSize).toBe("");
    expect(loader.style.width).toBe(expected);
    expect(loader.style.height).toBe(expected);
  });

  it.each([25, "25px", "1.5rem"])("preserves zero font size for %s", (size) => {
    render(<PacmanLoader size={size} data-testid="loader" />);

    expect(screen.getByTestId("loader").style.fontSize).toBe("0px");
  });

  it("respects an explicit font size override", () => {
    render(<PacmanLoader size="1.5em" cssOverride={{ fontSize: "24px" }} data-testid="loader" />);

    expect(screen.getByTestId("loader").style.fontSize).toBe("24px");
  });

  it("updates the wrapper font size when the size unit changes", () => {
    const { rerender } = render(<PacmanLoader size={25} data-testid="loader" />);
    expect(screen.getByTestId("loader").style.fontSize).toBe("0px");

    rerender(<PacmanLoader size="1.5em" data-testid="loader" />);
    expect(screen.getByTestId("loader").style.fontSize).toBe("");

    rerender(<PacmanLoader size={25} data-testid="loader" />);
    expect(screen.getByTestId("loader").style.fontSize).toBe("0px");
  });
});
