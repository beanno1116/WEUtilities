import { describe, expect, it } from "vitest";
import { getDatesInRange } from "../src/date.js";

const fmt = (dates) => dates.map((d) => d.toLocaleDateString("en-US"));

describe("getDatesInRange", () => {
  it("mixes ISO and US formats, both ends included", () =>
    expect(fmt(getDatesInRange("12-6-2026", "2026-12-08"))).toEqual(["12/6/2026", "12/7/2026", "12/8/2026"]));
  it("accepts Date objects and ignores their time", () =>
    expect(fmt(getDatesInRange(new Date(2026, 0, 31, 23, 59), new Date(2026, 1, 1, 0, 1)))).toEqual(["1/31/2026", "2/1/2026"]));
  it("crosses month, year and leap day boundaries", () => {
    expect(fmt(getDatesInRange("2024-02-28", "2024-03-01"))).toEqual(["2/28/2024", "2/29/2024", "3/1/2024"]);
    expect(getDatesInRange("2026-12-31", "2027-01-01")).toHaveLength(2);
  });
  it("returns every date at local midnight", () => {
    for (const d of getDatesInRange("2026-03-07", "2026-03-10")) {
      expect([d.getHours(), d.getMinutes(), d.getSeconds()]).toEqual([0, 0, 0]);
    }
  });
  it("returns one date when start equals end, and none when start is after end", () => {
    expect(getDatesInRange("2026-05-05", "2026-05-05")).toHaveLength(1);
    expect(getDatesInRange("2026-05-06", "2026-05-05")).toEqual([]);
  });
  it("rejects bad input", () => {
    expect(() => getDatesInRange("2026-02-30", "2026-03-01")).toThrow(RangeError);
    expect(() => getDatesInRange("2026/01/01", "2026-01-02")).toThrow(RangeError);
    expect(() => getDatesInRange(new Date("nope"), "2026-01-02")).toThrow(RangeError);
    expect(() => getDatesInRange(20260101, "2026-01-02")).toThrow(TypeError);
  });
});
