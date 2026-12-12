// Safe parsing. Each returns a clean value or `null`, and never throws.

/**
 * A finite number from a number or a plain numeric string (like `"12.50"`), otherwise `null`.
 * @param {unknown} value
 * @returns {number | null}
 */
export const numberOrNull = (value) => {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string") return null;

  const text = value.trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;

  const number = Number(text);
  return Number.isFinite(number) ? number : null;
};

/**
 * A whole number of zero or more (safe integer), otherwise `null`.
 * @param {unknown} value
 * @returns {number | null}
 */
export const countOrNull = (value) => {
  const count = numberOrNull(value);
  return Number.isSafeInteger(count) && count >= 0 ? count : null;
};

/**
 * The trimmed string when it has text, otherwise `null`.
 * @param {unknown} value
 * @returns {string | null}
 */
export const textOrNull = (value) =>
  typeof value === "string" && value.trim() !== "" ? value.trim() : null;

/**
 * The boolean primitive, otherwise `null`. A `Boolean` object is unwrapped.
 * @param {unknown} value
 * @returns {boolean | null}
 */
export const boolOrNull = (value) => {
  if (typeof value === "boolean") return value;
  if (value instanceof Boolean) return value.valueOf();
  return null;
};
