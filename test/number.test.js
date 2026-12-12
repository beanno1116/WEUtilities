import { describe, expect, it } from "vitest";
import { calculatePercentChange, getRandomIntegerInclusive, getUnit } from "../src/number.js";

describe("calculatePercentChange", () => {
  it.each([[50, 75, 50], [100, 50, -50], [20, 20, 0]])("%o to %o is %o%", (a, b, e) =>
    expect(calculatePercentChange(a, b)).toBe(e));
  it("returns null from a zero base", () => expect(calculatePercentChange(0, 10)).toBeNull());
  it("throws on non-numbers", () => expect(() => calculatePercentChange("1", 2)).toThrow(TypeError));
});

describe("getRandomIntegerInclusive", () => {
  it("stays within bounds and hits both ends", () => {
    const seen = new Set();
    for (let i = 0; i < 2000; i++) {
      const n = getRandomIntegerInclusive(1, 3);
      expect(Number.isInteger(n) && n >= 1 && n <= 3).toBe(true);
      seen.add(n);
    }
    expect([...seen].sort()).toEqual([1, 2, 3]);
  });
  it("defaults to 0..10", () => {
    const n = getRandomIntegerInclusive();
    expect(n >= 0 && n <= 10).toBe(true);
  });
  it("rounds bounds inward", () => {
    for (let i = 0; i < 200; i++) expect([1, 2]).toContain(getRandomIntegerInclusive(0.5, 2.5));
    expect(() => getRandomIntegerInclusive(1.2, 1.9)).toThrow(RangeError);
  });
  it("throws when min > max", () => expect(() => getRandomIntegerInclusive(5, 1)).toThrow(RangeError));
  it("throws on non-finite input", () => expect(() => getRandomIntegerInclusive(0, Infinity)).toThrow(TypeError));
});

describe("getUnit", () => {
  it.each([[1.5, "unit/lbs"], ["2.25", "unit/lbs"], [3, "units"], ["4", "units"]])(
    "%o -> %o", (v, e) => expect(getUnit(v)).toBe(e));
});
