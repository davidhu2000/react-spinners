import * as React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { ClipLoader, MoonLoader, SpinnersProvider } from "../src";

afterEach(cleanup);

function keyframeNames(style: HTMLStyleElement) {
  return Array.from(style.sheet!.cssRules, (rule) => (rule as CSSKeyframesRule).name);
}

function spinner(nonce?: string, container?: HTMLElement | ShadowRoot) {
  return (
    <SpinnersProvider nonce={nonce} container={container}>
      <MoonLoader />
    </SpinnersProvider>
  );
}

it("shares one nonce-bearing stylesheet in document.head across loaders", () => {
  render(
    <SpinnersProvider nonce="page">
      <ClipLoader aria-label="Clip" />
      <MoonLoader aria-label="Moon" />
    </SpinnersProvider>
  );

  const styles = document.head.querySelectorAll("style");
  expect(styles).toHaveLength(1);
  expect(styles[0].nonce).toBe("page");
  expect(keyframeNames(styles[0])).toEqual(
    expect.arrayContaining([
      screen.getByLabelText("Clip").style.animationName,
      screen.getByLabelText("Moon").style.animationName,
    ])
  );
});

it("replaces the stylesheet when the nonce changes and removes it on unmount", () => {
  const { rerender, unmount } = render(spinner("first"));
  const first = document.head.querySelector("style")!;
  const names = keyframeNames(first);

  rerender(spinner("second"));
  expect(first.isConnected).toBe(false);
  const second = document.head.querySelector("style")!;
  expect(second.nonce).toBe("second");
  expect(keyframeNames(second)).toEqual(names);

  unmount();
  expect(document.head.querySelector("style")).toBeNull();
});

it("keeps providers independent even when they use the same loader", () => {
  const first = render(spinner("first"));
  render(spinner("second"));

  const styles = document.head.querySelectorAll("style");
  expect(styles).toHaveLength(2);
  expect(keyframeNames(styles[1])).toEqual(keyframeNames(styles[0]));

  first.unmount();
  const remaining = document.head.querySelectorAll("style");
  expect(remaining).toHaveLength(1);
  expect(remaining[0].nonce).toBe("second");
});

it("registers the loader's keyframes inside its shadow root", ({ onTestFinished }) => {
  const host = document.body.appendChild(document.createElement("div"));
  onTestFinished(() => host.remove());
  const shadow = host.attachShadow({ mode: "open" });
  const { unmount } = render(spinner(undefined, shadow), { container: shadow });

  const name = shadow.querySelector("span")!.style.animationName;
  const styles = shadow.querySelectorAll("style");
  expect(styles).toHaveLength(1);
  expect(keyframeNames(styles[0])).toContain(name);
  expect(document.head.querySelector("style")).toBeNull();

  unmount();
  expect(shadow.querySelector("style")).toBeNull();
});

it("moves the stylesheet to a custom element and preserves the nonce", ({ onTestFinished }) => {
  const target = document.body.appendChild(document.createElement("div"));
  onTestFinished(() => target.remove());
  const { rerender, unmount } = render(spinner("page"));
  const names = keyframeNames(document.head.querySelector("style")!);

  rerender(spinner("page", target));
  expect(document.head.querySelector("style")).toBeNull();
  const style = target.querySelector("style")!;
  expect(style.nonce).toBe("page");
  expect(keyframeNames(style)).toEqual(names);

  unmount();
  expect(target.querySelector("style")).toBeNull();
});
