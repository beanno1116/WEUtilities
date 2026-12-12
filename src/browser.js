// Browser-only helpers. Safe to import in Node: they return a fallback instead of crashing.

/**
 * The last segment of the current page path, e.g. `/stores/42/` gives `"42"`. Returns `""` outside a browser.
 * @returns {string}
 */
export const getLastPathSegment = () => {
  if (typeof window === "undefined" || !window.location) return "";
  return window.location.pathname.split("/").filter(Boolean).pop() || "";
};

/**
 * True when the value is a DOM element. Returns `false` outside a browser.
 * @param {unknown} value
 * @returns {value is HTMLElement}
 */
export const isHTMLElement = (value) =>
  typeof HTMLElement !== "undefined" && value instanceof HTMLElement;
