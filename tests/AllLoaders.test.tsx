import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as Loaders from "../src/loaders";

afterEach(cleanup);

function animatedStyles(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>("*"),
    (element) => element.style
  ).filter((style) => style.animationName);
}

describe.each(Object.entries(Loaders))("%s", (_, Loader) => {
  it("renders nothing when loading is false", () => {
    const { container } = render(<Loader loading={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders a single element so layouts around it are unaffected", () => {
    const { container } = render(<Loader />);
    expect(container.children).toHaveLength(1);
  });

  it("forwards HTML attributes and style overrides to the wrapper", () => {
    render(<Loader aria-label="Loading" cssOverride={{ overflow: "scroll" }} />);
    expect(screen.getByLabelText("Loading")).toHaveStyle({ overflow: "scroll" });
  });

  it("hydrates server-rendered HTML without warnings", () => {
    const consoleError = vi.spyOn(console, "error");
    const container = document.createElement("div");
    document.body.append(container);
    // Hide the browser so the loader renders as it would on a server.
    vi.stubGlobal("window", undefined);
    container.innerHTML = renderToString(<Loader />);
    vi.unstubAllGlobals();
    render(<Loader />, { container, hydrate: true });
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("references registered keyframes", () => {
    const { container } = render(<Loader />);
    const keyframes = Array.from(document.styleSheets).flatMap((sheet) =>
      Array.from(sheet.cssRules, (rule) => (rule as CSSKeyframesRule).name)
    );
    const names = animatedStyles(container).flatMap((style) => style.animationName.split(/,\s*/));
    expect(names.length).toBeGreaterThan(0);
    expect(keyframes).toEqual(expect.arrayContaining(names));
  });

  it("halves animation durations at double speed", () => {
    const { container, rerender } = render(<Loader />);
    const durations = () =>
      animatedStyles(container).map((style) => parseFloat(style.animationDuration));

    const normal = durations();
    for (const duration of normal) expect(duration).toBeGreaterThan(0);
    rerender(<Loader speedMultiplier={2} />);
    expect(durations()).toEqual(normal.map((duration) => duration / 2));
  });
});

it("applies size, margin and color to the dots", () => {
  render(<Loaders.BeatLoader aria-label="Dots" size="1.5em" margin={3} color="#ff0000" />);
  expect(screen.getByLabelText("Dots").querySelector("span")!.style).toMatchObject({
    width: "1.5em",
    height: "1.5em",
    margin: "3px",
    backgroundColor: "rgb(255, 0, 0)",
  });
});

it("renders the requested number of bars with custom dimensions", () => {
  render(<Loaders.ScaleLoader aria-label="Bars" barCount={3} width={6} height={20} radius={1} />);
  const bars = screen.getByLabelText("Bars").querySelectorAll("span");
  expect(bars).toHaveLength(3);
  expect(bars[0]).toHaveStyle({ width: "6px", height: "20px", borderRadius: "1px" });
});

it("preserves the inherited font size for font-relative Pacman sizing", () => {
  render(
    <div style={{ fontSize: 20 }}>
      <Loaders.PacmanLoader aria-label="Pacman" size="1.5em" />
    </div>
  );
  const loader = screen.getByLabelText("Pacman");
  expect(loader).toHaveStyle({ width: "60px", height: "60px" });
});

it("keeps different HashLoader colors separate", () => {
  render(
    <>
      <Loaders.HashLoader color="red" aria-label="Red" />
      <Loaders.HashLoader color="green" aria-label="Green" />
    </>
  );
  const color = (label: string) => screen.getByLabelText(label).querySelector("span")!.style.color;
  expect(color("Red")).not.toBe(color("Green"));
});
