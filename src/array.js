/**
 * A new array without any items strictly equal (`===`) to `item`. The original is not changed.
 * @template T
 * @param {T[]} arr
 * @param {T} item
 * @returns {T[]}
 */
export const removeFromArray = (arr, item) => {
  if (!Array.isArray(arr)) throw new TypeError("[removeFromArray] arr must be an array");
  return arr.filter((entry) => entry !== item);
};

/**
 * The item at `index`, or `undefined` when the index is out of range. Negative indexes count from the end.
 * @template T
 * @param {T[]} array
 * @param {number} index
 * @returns {T | undefined}
 */
export const itemAtArrayIndex = (array, index) => {
  if (!Array.isArray(array)) throw new TypeError("[itemAtArrayIndex] array must be an array");
  return array.at(index);
};

/**
 * Yields at most the first `n` items of any iterable, then stops.
 * @template T
 * @param {number} n
 * @param {Iterable<T>} iterable
 * @returns {Generator<T, void, unknown>}
 */
export const take = function* (n, iterable) {
  if (n <= 0) return;
  for (const item of iterable) {
    yield item;
    if (--n <= 0) return;
  }
};
