import { isNumber } from "./is.js";

/**
 * Percent change from `value` to `changeValue`, e.g. `(50, 75)` gives `50`.
 * Returns `null` when `value` is 0, because the change is undefined.
 * @param {number} value - Starting value.
 * @param {number} changeValue - New value.
 * @returns {number | null}
 */
export const calculatePercentChange = (value, changeValue) => {
  if (!isNumber(value) || !isNumber(changeValue)) {
    throw new TypeError("[calculatePercentChange] value and changeValue must be finite numbers");
  }
  if (value === 0) return null;
  return ((changeValue - value) / value) * 100;
};

/**
 * A random integer from `min` to `max`, both included. Not for security use.
 * @param {number} [min=0]
 * @param {number} [max=10]
 * @returns {number}
 */
export const getRandomIntegerInclusive = (min = 0, max = 10) => {
  if (!isNumber(min) || !isNumber(max)) {
    throw new TypeError("[getRandomIntegerInclusive] min and max must be finite numbers");
  }
  const low = Math.ceil(min);
  const high = Math.floor(max);
  if (low > high) throw new RangeError("[getRandomIntegerInclusive] min cannot be greater than max");
  return Math.floor(Math.random() * (high - low + 1)) + low;
};

/**
 * The unit label for a quantity: `"unit/lbs"` for a decimal (weighed) quantity, otherwise `"units"`.
 * @param {number | string} unitValue
 * @returns {"unit/lbs" | "units"}
 */
export const getUnit = (unitValue) => (String(unitValue).includes(".") ? "unit/lbs" : "units");
