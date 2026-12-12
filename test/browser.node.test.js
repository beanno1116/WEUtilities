// Runs in plain Node, where there is no window or DOM.
import { describe, expect, it } from "vitest";
import { getLastPathSegment, isHTMLElement } from "../src/browser.js";

describe("browser helpers outside a browser", () => {
  it("getLastPathSegment returns an empty string", () => expect(getLastPathSegment()).toBe(""));
  it("isHTMLElement returns false", () => expect(isHTMLElement({})).toBe(false));
});
