// Type checks. These never throw: they always return a boolean.

/**
 * True when the value is `null` or `undefined`.
 * @param {unknown} value
 * @returns {value is null | undefined}
 */
export const isNullOrUndefined = (value) => value === undefined || value === null;

/**
 * True for any function, including async functions, generators and classes.
 * @param {unknown} value
 * @returns {value is Function}
 */
export const isFunction = (value) => typeof value === "function";

/**
 * True for a finite number primitive. Rejects `NaN`, `Infinity` and `-Infinity`.
 * @param {unknown} value
 * @returns {value is number}
 */
export const isNumber = (value) => typeof value === "number" && Number.isFinite(value);

/**
 * @param {unknown} value
 * @returns {value is any[]}
 */
export const isArray = (value) => Array.isArray(value);

/**
 * True for a non-null object that is not an array.
 * @param {unknown} value
 * @returns {value is Record<PropertyKey, unknown>}
 */
export const isObject = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * True for a string primitive or a `String` object.
 * @param {unknown} value
 * @returns {value is string | String}
 */
export const isString = (value) => typeof value === "string" || value instanceof String;

/**
 * True for a boolean primitive. Returns `false` (instead of throwing) for `null` or `undefined`.
 * @param {unknown} value
 * @returns {value is boolean}
 */
export const isBool = (value) => typeof value === "boolean";

/**
 * True when the value is a finite number below zero. Returns `false` for non-numbers.
 * @param {unknown} value
 * @returns {boolean}
 */
export const isNegative = (value) => isNumber(value) && value < 0;

/**
 * True when the value is `null`, `undefined`, or a plain object with no own keys.
 * @param {unknown} value
 * @returns {boolean}
 */
export const isObjectNullOrEmpty = (value) =>
  isNullOrUndefined(value) || (isObject(value) && Object.keys(value).length === 0);

/**
 * True for a string with at least one non-whitespace character.
 * @param {unknown} value
 * @returns {value is string}
 */
export const hasText = (value) => typeof value === "string" && value.trim().length > 0;

/**
 * True for a usable store id: a non-blank string or a finite number.
 * @param {unknown} value
 * @returns {value is string | number}
 */
export const hasStoreId = (value) => hasText(value) || isNumber(value);
