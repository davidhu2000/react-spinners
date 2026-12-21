import { describe, expect, it, vi } from "vitest";
import { cssValue, parseLengthAndUnit } from "./unitConverter";

describe("CSS lengths", () => {
  it.each([
    [12, 12, "px"],
    ["12px", 12, "px"],
    ["12.5em", 12.5, "em"],
    ["50%", 50, "%"],
  ] as const)("parses and formats %s without a warning", (input, value, unit) => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(parseLengthAndUnit(input)).toEqual({ value, unit });
    expect(cssValue(input)).toBe(`${value}${unit}`);
    expect(warn).not.toHaveBeenCalled();
  });

  it.each(["12", "12fd"])("warns and falls back to pixels for %s", (input) => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(cssValue(input)).toBe("12px");
    expect(warn).toHaveBeenCalledWith(expect.stringContaining(input));
  });
});
