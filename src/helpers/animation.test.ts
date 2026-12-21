import { beforeEach, describe, expect, it, vi } from "vitest";
import { createAnimation } from "./animation";

function keyframeRules(sheet: CSSStyleSheet) {
  return Array.from(sheet.cssRules).filter((rule): rule is CSSKeyframesRule => "name" in rule);
}

describe("createAnimation", () => {
  beforeEach(() => {
    document.head.replaceChildren();
  });

  it("shares a stylesheet and reuses identical keyframes", () => {
    const frames = "0% { opacity: 0 }";
    const name = createAnimation("TestLoader", frames, "fade").name;
    const sheet = document.styleSheets[0];
    const rule = keyframeRules(sheet)[0];
    expect(rule.name).toBe(name);
    expect(rule.cssText).toContain("opacity: 0");

    createAnimation("TestLoader", frames, "fade");
    expect(keyframeRules(sheet)).toHaveLength(1);
    expect(keyframeRules(sheet)[0]).toBe(rule);

    createAnimation("TestLoader", frames, "fade-out");
    expect(document.styleSheets).toHaveLength(1);
    expect(keyframeRules(sheet)).toHaveLength(2);
  });

  it("replaces only the changed animation, including when a size is restored", () => {
    const other = createAnimation("TestLoader", "0% { opacity: 0 }", "slide-out").name;
    for (const size of [10, 20, 10]) {
      const name = createAnimation("TestLoader", `0% { width: ${size}px }`, "slide").name;
      const rules = keyframeRules(document.styleSheets[0]);
      expect(rules).toHaveLength(2);
      expect(rules).toContainEqual(expect.objectContaining({ name: other }));
      expect(rules.find((rule) => rule.name === name)?.cssText).toContain(`width: ${size}px`);
    }
  });

  it("returns the animation name when a stylesheet is unavailable", () => {
    const sheet = vi.spyOn(HTMLStyleElement.prototype, "sheet", "get").mockReturnValue(null);
    expect(createAnimation("TestLoader", "", "fade").name).toBe("react-spinners-TestLoader-fade");
    expect(sheet).toHaveBeenCalled();
  });
});
