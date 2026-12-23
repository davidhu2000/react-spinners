import { beforeEach, describe, expect, it, vi } from "vitest";
import { createAnimationSheet, keyframes } from "./animation";

describe("animation stylesheet", () => {
  const animations = createAnimationSheet();

  function createAnimation(loader: string, frames: string, suffix: string) {
    const animation = keyframes(loader, frames, suffix);
    animations.insert(animation);
    return animation.name;
  }

  beforeEach(() => {
    document.head.replaceChildren();
  });

  it("shares a stylesheet and reuses identical keyframes", () => {
    const frames = "0% { opacity: 0 }";
    const name = createAnimation("TestLoader", frames, "fade");
    const sheet = document.styleSheets[0];
    const rule = sheet.cssRules[0] as CSSKeyframesRule;
    expect(rule.name).toBe(name);
    expect(rule.cssText).toContain("opacity: 0");

    createAnimation("TestLoader", frames, "fade");
    expect(sheet.cssRules).toHaveLength(1);
    expect(sheet.cssRules[0]).toBe(rule);

    createAnimation("TestLoader", frames, "fade-out");
    expect(document.styleSheets).toHaveLength(1);
    expect(sheet.cssRules).toHaveLength(2);
  });

  it("replaces only the changed animation, including when a size is restored", () => {
    createAnimation("TestLoader", "0% { width: 0px }", "slide");
    const other = createAnimation("TestLoader", "0% { opacity: 0 }", "slide-out");
    for (const size of [10, 20, 10]) {
      const name = createAnimation("TestLoader", `0% { width: ${size}px }`, "slide");
      const rules = Array.from(document.styleSheets[0].cssRules) as CSSKeyframesRule[];
      expect(rules).toHaveLength(2);
      expect(rules).toContainEqual(expect.objectContaining({ name: other }));
      expect(rules.find((rule) => rule.name === name)?.cssText).toContain(`width: ${size}px`);
    }
  });

  it("returns the animation name when a stylesheet is unavailable", () => {
    const sheet = vi.spyOn(HTMLStyleElement.prototype, "sheet", "get").mockReturnValue(null);
    expect(createAnimation("TestLoader", "", "fade")).toBe("react-spinners-TestLoader-fade");
    expect(sheet).toHaveBeenCalled();
  });
});
