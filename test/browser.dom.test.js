// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { getLastPathSegment, isHTMLElement } from "../src/browser.js";

afterEach(() => window.history.replaceState(null, "", "/"));

describe("getLastPathSegment", () => {
  it.each([["/stores/42", "42"], ["/stores/42/", "42"], ["/", ""], ["/a/b/c?x=1", "c"]])(
    "%s -> %o", (path, expected) => {
      window.history.replaceState(null, "", path);
      expect(getLastPathSegment()).toBe(expected);
    });
});

describe("isHTMLElement", () => {
  it("is true for DOM elements and false for everything else", () => {
    expect(isHTMLElement(document.createElement("div"))).toBe(true);
    expect(isHTMLElement(document.createTextNode("x"))).toBe(false);
    expect(isHTMLElement({ tagName: "DIV" })).toBe(false);
  });
});
