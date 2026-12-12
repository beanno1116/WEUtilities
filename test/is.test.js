import { describe, expect, it } from "vitest";
import {
  hasStoreId, hasText, isArray, isBool, isFunction, isNegative, isNullOrUndefined,
  isNumber, isObject, isObjectNullOrEmpty, isString,
} from "../src/is.js";

describe("isNullOrUndefined", () => {
  it.each([[null, true], [undefined, true], [0, false], ["", false], [false, false]])(
    "%o -> %o", (value, expected) => expect(isNullOrUndefined(value)).toBe(expected));
});

describe("isFunction", () => {
  it("accepts every kind of function", () => {
    expect(isFunction(() => {})).toBe(true);
    expect(isFunction(async () => {})).toBe(true);
    expect(isFunction(function* () {})).toBe(true);
    expect(isFunction(class {})).toBe(true);
  });
  it.each([null, undefined, {}, "fn", 1])("rejects %o", (value) => expect(isFunction(value)).toBe(false));
});

describe("isNumber", () => {
  it.each([0, -1, 1.5, Number.MAX_SAFE_INTEGER])("accepts %o", (v) => expect(isNumber(v)).toBe(true));
  it.each([NaN, Infinity, -Infinity, "1", null, new Number(1)])("rejects %o", (v) => expect(isNumber(v)).toBe(false));
});

describe("isArray / isObject / isString / isBool", () => {
  it("isArray", () => {
    expect(isArray([])).toBe(true);
    expect(isArray({ length: 0 })).toBe(false);
  });
  it("isObject excludes null and arrays", () => {
    expect(isObject({})).toBe(true);
    expect(isObject(new Date())).toBe(true);
    expect(isObject(null)).toBe(false);
    expect(isObject([])).toBe(false);
  });
  it("isString accepts primitives and String objects", () => {
    expect(isString("")).toBe(true);
    expect(isString(new String("x"))).toBe(true);
    expect(isString(1)).toBe(false);
  });
  it("isBool never throws", () => {
    expect(isBool(true)).toBe(true);
    expect(isBool(false)).toBe(true);
    expect(isBool(null)).toBe(false);
    expect(isBool(undefined)).toBe(false);
    expect(isBool("true")).toBe(false);
  });
});

describe("isNegative", () => {
  it.each([[-1, true], [-0.01, true], [0, false], [5, false], ["-1", false], [-Infinity, false]])(
    "%o -> %o", (value, expected) => expect(isNegative(value)).toBe(expected));
});

describe("isObjectNullOrEmpty", () => {
  it.each([[null, true], [undefined, true], [{}, true], [{ a: 1 }, false], [[], false], ["", false]])(
    "%o -> %o", (value, expected) => expect(isObjectNullOrEmpty(value)).toBe(expected));
});

describe("hasText / hasStoreId", () => {
  it("hasText needs a non-blank string", () => {
    expect(hasText(" a ")).toBe(true);
    expect(hasText("   ")).toBe(false);
    expect(hasText(1)).toBe(false);
  });
  it("hasStoreId accepts text or finite numbers", () => {
    expect(hasStoreId("A12")).toBe(true);
    expect(hasStoreId(42)).toBe(true);
    expect(hasStoreId(0)).toBe(true);
    expect(hasStoreId(NaN)).toBe(false);
    expect(hasStoreId("")).toBe(false);
    expect(hasStoreId(null)).toBe(false);
  });
});
