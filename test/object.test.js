import { describe, expect, it } from "vitest";
import { mergeObjects, objectEqualObjet, objectsEqual } from "../src/object.js";

describe("objectsEqual", () => {
  it("compares nested objects and arrays deeply", () => {
    expect(objectsEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toBe(true);
    expect(objectsEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 3 }] })).toBe(false);
  });
  it("ignores key order", () => expect(objectsEqual({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true));
  it("rejects different keys with the same count", () => expect(objectsEqual({ a: 1 }, { b: 1 })).toBe(false));
  it("does not treat undefined values as missing keys", () => expect(objectsEqual({ a: undefined }, { b: undefined })).toBe(false));
  it("compares Dates by time", () => {
    expect(objectsEqual(new Date(5), new Date(5))).toBe(true);
    expect(objectsEqual(new Date(5), new Date(6))).toBe(false);
  });
  it("treats NaN as equal to NaN", () => expect(objectsEqual({ n: NaN }, { n: NaN })).toBe(true));
  it("does not mix arrays and objects", () => expect(objectsEqual([1], { 0: 1 })).toBe(false));
  it("byReference only checks identity", () => {
    const a = { x: 1 };
    expect(objectsEqual(a, a, true)).toBe(true);
    expect(objectsEqual(a, { x: 1 }, true)).toBe(false);
  });
  it("keeps the old name working", () => expect(objectEqualObjet).toBe(objectsEqual));
});

describe("mergeObjects", () => {
  it("merges with the second object winning", () =>
    expect(mergeObjects({ a: 1, b: 1 }, { b: 2, c: 3 })).toEqual({ a: 1, b: 2, c: 3 }));
  it("deep clones so the inputs are never shared", () => {
    const a = { nested: { x: 1 } };
    const merged = mergeObjects(a, {});
    merged.nested.x = 99;
    expect(a.nested.x).toBe(1);
  });
  it("defaults to empty objects", () => expect(mergeObjects()).toEqual({}));
  it("returns null for non-objects", () => {
    expect(mergeObjects([], {})).toBeNull();
    expect(mergeObjects({}, null)).toBeNull();
  });
});
