import { describe, expect, it } from "vitest";
import { capitalizeFirstLetter, hashString, removeAllSpaces, uuid } from "../src/string.js";

describe("capitalizeFirstLetter", () => {
  it("uppercases only the first letter", () => expect(capitalizeFirstLetter("hello world")).toBe("Hello world"));
  it("returns empty and non-string values unchanged", () => {
    expect(capitalizeFirstLetter("")).toBe("");
    expect(capitalizeFirstLetter(null)).toBe(null);
    expect(capitalizeFirstLetter(undefined)).toBe(undefined);
  });
});

describe("removeAllSpaces", () => {
  it("removes spaces but keeps tabs", () => expect(removeAllSpaces(" a b\tc ")).toBe("ab\tc"));
  it("throws on non-strings", () => expect(() => removeAllSpaces(5)).toThrow(TypeError));
});

describe("hashString", () => {
  it("is stable for the same input", () => expect(hashString("store-1")).toBe(hashString("store-1")));
  it("matches the original algorithm", () => {
    // Values produced by the original Utils.js implementation.
    expect(hashString("abc")).toBe(96354);
    expect(hashString("")).toBe(0);
    expect(hashString("long string ".repeat(50))).toBe(745566554);
  });
  it("uses the prefix as prefix_string", () => expect(hashString("b", "a")).toBe(hashString("a_b")));
  it("always returns a non-negative integer", () => {
    for (const s of ["a", "long string ".repeat(50), "ünïcødé"]) {
      const h = hashString(s);
      expect(Number.isInteger(h) && h >= 0).toBe(true);
    }
  });
  it("throws on non-strings", () => expect(() => hashString(1)).toThrow(TypeError));
});

describe("uuid", () => {
  it("is 64 URL-safe characters after the prefix", () => {
    const id = uuid("ord_");
    expect(id.startsWith("ord_")).toBe(true);
    expect(id.slice(4)).toMatch(/^[A-Za-z0-9_-]{64}$/);
  });
  it("does not repeat", () => {
    const ids = new Set(Array.from({ length: 1000 }, () => uuid()));
    expect(ids.size).toBe(1000);
  });
});
