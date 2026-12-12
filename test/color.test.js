import { describe, expect, it } from "vitest";
import { getHeatColor, hexColorWithOpacity, hslToHex } from "../src/color.js";

describe("hslToHex", () => {
  it.each([
    [[0, 100, 50], "#ff0000"], [[120, 100, 50], "#00ff00"], [[240, 100, 50], "#0000ff"],
    [[0, 0, 100], "#ffffff"], [[0, 0, 0], "#000000"], [[360, 100, 50], "#ff0000"], [[-120, 100, 50], "#0000ff"],
  ])("hsl%o -> %s", (args, hex) => expect(hslToHex(...args)).toBe(hex));
});

describe("hexColorWithOpacity", () => {
  it.each([
    ["#ff0000", 0.5, "#ff000080"], ["00ff00", 1, "#00ff00ff"], ["#abc", 0, "#aabbcc00"],
    ["#000000", 2, "#000000ff"], ["#000000", -1, "#00000000"],
  ])("%s at %o -> %s", (hex, o, e) => expect(hexColorWithOpacity(hex, o)).toBe(e));
});

describe("getHeatColor", () => {
  it("goes from red-ish at the start to green at the end", () => {
    expect(getHeatColor(0, 5)).toBe(hslToHex(6, 100, 65));
    expect(getHeatColor(4, 5)).toBe(hslToHex(120, 100, 65));
  });
  it("handles a single item without dividing by zero", () => expect(getHeatColor(0, 1)).toMatch(/^#[0-9a-f]{6}$/));
});
