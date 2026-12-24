import { cleanup, render } from "@testing-library/react";
import { version } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { defineKeyframes, Keyframes } from "./keyframes";
import { SpinnersProvider } from "./SpinnersProvider";

afterEach(cleanup);

function countRules(name: string) {
  return Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules) as CSSKeyframesRule[])
    .filter((rule) => rule.name === name).length;
}

describe("keyframes", () => {
  it("builds the CSS without adding it to the page", () => {
    const fade = defineKeyframes("Test-unused", "from {opacity: 0}");
    expect(fade).toEqual({
      name: "react-spinners-Test-unused",
      css: "@keyframes react-spinners-Test-unused { from {opacity: 0} }",
    });
    expect(countRules(fade.name)).toBe(0);
  });

  it("renders every animation it is given", () => {
    const fade = defineKeyframes("Test-fade", "from {opacity: 0}");
    const spin = defineKeyframes("Test-spin", "to {transform: rotate(360deg)}");
    render(<Keyframes animations={[fade, spin]} />);
    expect(countRules(fade.name)).toBe(1);
    expect(countRules(spin.name)).toBe(1);
  });

  // Older versions render one style per spinner.
  it.skipIf(parseInt(version) < 19)("shares one style between identical spinners", () => {
    const pulse = defineKeyframes("Test-pulse", "to {opacity: 0}");
    render(
      <>
        <Keyframes animations={[pulse]} />
        <Keyframes animations={[pulse]} />
      </>
    );
    expect(countRules(pulse.name)).toBe(1);
  });

  it("keeps the CSS inside a shadow root", () => {
    const spin = defineKeyframes("Test-shadow", "to {transform: rotate(360deg)}");
    const shadowRoot = document.createElement("div").attachShadow({ mode: "open" });
    render(<Keyframes animations={[spin]} />, { container: shadowRoot });
    expect(shadowRoot.querySelector("style")?.textContent).toBe(spin.css);
    expect(countRules(spin.name)).toBe(0);
  });

  it("puts the nonce from SpinnersProvider on every style", () => {
    const fade = defineKeyframes("Test-nonce", "from {opacity: 0}");
    const { container } = render(
      <SpinnersProvider nonce="abc">
        <Keyframes animations={[fade]} />
        <Keyframes animations={[fade]} />
      </SpinnersProvider>
    );
    const styles = Array.from(container.querySelectorAll("style"));
    expect(styles.map((style) => style.nonce)).toEqual(["abc", "abc"]);
  });

  it("includes the CSS in server-rendered HTML", () => {
    const fade = defineKeyframes("Test-server", "from {opacity: 0}");
    expect(renderToString(<Keyframes animations={[fade]} />)).toContain(fade.css);
  });
});
