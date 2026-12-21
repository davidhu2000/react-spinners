import { describe, expect, it } from "vitest";
import { calculateRgba } from "./colors";

describe("calculateRgba", () => {
  it.each(["rgb", "rgba"])("preserves explicit alpha in %s colors", (fn) => {
    expect(calculateRgba(`${fn}(10, 20, 30, 0.5)`, 1)).toBe("rgba(10, 20, 30, 0.5)");
    expect(calculateRgba(`${fn}(10 20 30 / 0.5)`, 1)).toBe("rgba(10 20 30 / 0.5)");
  });

  it.each(["rgb", "rgba"])("adds missing alpha to %s colors", (fn) => {
    expect(calculateRgba(`${fn}(10, 20, 30)`, 0.5)).toBe("rgba(10, 20, 30, 0.5)");
    expect(calculateRgba(`${fn}(10 20 30)`, 0.5)).toBe("rgba(10 20 30 / 0.5)");
  });

  it.each(["#aabbcc", "#abc", "abc"])("converts %s to RGBA", (hex) => {
    expect(calculateRgba(hex, 0.5)).toBe("rgba(170, 187, 204, 0.5)");
  });

  it("does not throw on incomplete hex input", () => {
    expect(() => calculateRgba("f", 1)).not.toThrow();
  });

  it.each([
    ["maroon", "128, 0, 0"],
    ["red", "255, 0, 0"],
    ["orange", "255, 165, 0"],
    ["yellow", "255, 255, 0"],
    ["olive", "128, 128, 0"],
    ["green", "0, 128, 0"],
    ["purple", "128, 0, 128"],
    ["fuchsia", "255, 0, 255"],
    ["lime", "0, 255, 0"],
    ["teal", "0, 128, 128"],
    ["aqua", "0, 255, 255"],
    ["blue", "0, 0, 255"],
    ["navy", "0, 0, 128"],
    ["black", "0, 0, 0"],
    ["gray", "128, 128, 128"],
    ["silver", "192, 192, 192"],
    ["white", "255, 255, 255"],
  ])("converts %s to RGBA", (color, rgb) => {
    expect(calculateRgba(color, 0.7)).toBe(`rgba(${rgb}, 0.7)`);
  });
});
