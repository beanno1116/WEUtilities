/**
 * Uppercases the first character. Empty or non-string values are returned unchanged.
 * @template T
 * @param {T} str
 * @returns {T | string}
 */
export const capitalizeFirstLetter = (str) => {
  if (typeof str !== "string" || str === "") return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Removes every space character (other whitespace like tabs is kept).
 * @param {string} str
 * @returns {string}
 */
export const removeAllSpaces = (str) => {
  if (typeof str !== "string") throw new TypeError("[removeAllSpaces] str must be a string");
  return str.replaceAll(" ", "");
};

/**
 * A fast, non-cryptographic 32-bit hash of a string, returned as a positive integer.
 * Same input always gives the same output. Not for passwords or security.
 * @param {string} str
 * @param {string} [prefix] - Hashed as `${prefix}_${str}` when given.
 * @returns {number}
 */
export const hashString = (str, prefix) => {
  if (typeof str !== "string") throw new TypeError("[hashString] str must be a string");
  const input = prefix ? `${prefix}_${str}` : str;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = ((hash << 5) - hash + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
};

const ID_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

/**
 * A random 64-character id from letters, digits, `-` and `_`, with an optional prefix.
 * Uses `crypto.getRandomValues`, available in browsers and Node 20+.
 * @param {string} [prefix=""]
 * @returns {string}
 */
export const uuid = (prefix = "") => {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(64));
  let text = prefix;
  // ID_CHARS has 64 characters, so masking to 6 bits gives an even spread.
  for (const byte of bytes) text += ID_CHARS[byte & 63];
  return text;
};
