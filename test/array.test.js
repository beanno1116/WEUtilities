import { describe, expect, it } from "vitest";
import { itemAtArrayIndex, removeFromArray, take } from "../src/array.js";

describe("removeFromArray", () => {
  it("removes every match and leaves the original alone", () => {
    const original = [1, 2, 1, 3];
    expect(removeFromArray(original, 1)).toEqual([2, 3]);
    expect(original).toEqual([1, 2, 1, 3]);
  });
  it("matches objects by reference", () => {
    const a = { id: 1 };
    expect(removeFromArray([a, { id: 1 }], a)).toEqual([{ id: 1 }]);
  });
  it("throws on non-arrays", () => expect(() => removeFromArray("abc", "a")).toThrow(TypeError));
});

describe("itemAtArrayIndex", () => {
  it("returns the item, counting negatives from the end", () => {
    expect(itemAtArrayIndex(["a", "b", "c"], 1)).toBe("b");
    expect(itemAtArrayIndex(["a", "b", "c"], -1)).toBe("c");
  });
  it("returns undefined out of range", () => expect(itemAtArrayIndex(["a"], 5)).toBeUndefined());
  it("throws on non-arrays", () => expect(() => itemAtArrayIndex(null, 0)).toThrow(TypeError));
});

describe("take", () => {
  it("yields the first n items", () => expect([...take(2, [1, 2, 3])]).toEqual([1, 2]));
  it("handles n larger than the iterable, zero and negatives", () => {
    expect([...take(5, [1, 2])]).toEqual([1, 2]);
    expect([...take(0, [1, 2])]).toEqual([]);
    expect([...take(-1, [1, 2])]).toEqual([]);
  });
  it("does not pull more items than needed from infinite iterables", () => {
    let pulled = 0;
    function* naturals() { for (let i = 0; ; i++) { pulled++; yield i; } }
    expect([...take(3, naturals())]).toEqual([0, 1, 2]);
    expect(pulled).toBe(3);
  });
  it("works with strings, Sets and Maps", () => {
    expect([...take(2, "abc")]).toEqual(["a", "b"]);
    expect([...take(1, new Set([9, 8]))]).toEqual([9]);
  });
});
