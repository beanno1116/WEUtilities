import { isObject } from "./is.js";

/**
 * Deep equality for plain objects, arrays and primitives (uses `Object.is` for primitives).
 * With `byReference` true, only checks whether both are the same object.
 * @param {unknown} a
 * @param {unknown} b
 * @param {boolean} [byReference=false]
 * @returns {boolean}
 */
export const objectsEqual = (a, b, byReference = false) => {
  if (Object.is(a, b)) return true;
  if (byReference) return false;

  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((value, i) => objectsEqual(value, b[i]));
  }
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (!isObject(a) || !isObject(b)) return false;

  const keysA = Object.keys(a);
  if (keysA.length !== Object.keys(b).length) return false;
  return keysA.every((key) => Object.hasOwn(b, key) && objectsEqual(a[key], b[key]));
};

/**
 * Old name for {@link objectsEqual}, kept so existing code keeps working.
 * @deprecated Use `objectsEqual`.
 */
export const objectEqualObjet = objectsEqual;

/**
 * A deep-cloned merge of two plain objects. Keys in `merger` win. Returns `null` if either isn't an object.
 * @template {object} A
 * @template {object} B
 * @param {A} [mergee={}]
 * @param {B} [merger={}]
 * @returns {(A & B) | null}
 */
export const mergeObjects = (mergee = /** @type {A} */ ({}), merger = /** @type {B} */ ({})) => {
  if (!isObject(mergee) || !isObject(merger)) return null;
  return Object.assign({}, structuredClone(mergee), structuredClone(merger));
};
