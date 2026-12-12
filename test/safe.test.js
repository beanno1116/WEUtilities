import { describe, expect, it } from "vitest";
import { boolOrNull, countOrNull, numberOrNull, textOrNull } from "../src/safe.js";

describe("numberOrNull", () => {
  it.each([[5, 5], ["12.50", 12.5], [" -3 ", -3], [".5", 0.5], ["+7", 7], ["1.", 1]])(
    "%o -> %o", (value, expected) => expect(numberOrNull(value)).toBe(expected));
  it.each([NaN, Infinity, "", "abc", "1e3", "1,000", "$5", "0x10", null, undefined, true, [], {}])(
    "%o -> null", (value) => expect(numberOrNull(value)).toBeNull());
});

describe("countOrNull", () => {
  it.each([[0, 0], ["3", 3], [10, 10]])("%o -> %o", (v, e) => expect(countOrNull(v)).toBe(e));
  it.each([-1, 1.5, "2.5", "x", 2 ** 60])("%o -> null", (v) => expect(countOrNull(v)).toBeNull());
});

describe("textOrNull", () => {
  it("trims text", () => expect(textOrNull("  hi  ")).toBe("hi"));
  it.each(["", "   ", 5, null])("%o -> null", (v) => expect(textOrNull(v)).toBeNull());
});

describe("boolOrNull", () => {
  it("returns booleans and unwraps Boolean objects", () => {
    expect(boolOrNull(true)).toBe(true);
    expect(boolOrNull(false)).toBe(false);
    expect(boolOrNull(new Boolean(false))).toBe(false);
  });
  it.each(["true", 0, 1, null])("%o -> null", (v) => expect(boolOrNull(v)).toBeNull());
});
