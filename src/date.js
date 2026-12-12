/**
 * Turns a Date or a `YYYY-MM-DD` / `M-D-YYYY` string into a local Date at midnight.
 * @param {Date | string} value
 * @returns {Date}
 */
const toLocalDay = (value) => {
  if (value instanceof Date) {
    const date = new Date(value.getTime());
    if (Number.isNaN(date.getTime())) throw new RangeError("[getDatesInRange] Invalid Date object");
    date.setHours(0, 0, 0, 0);
    return date;
  }
  if (typeof value !== "string") {
    throw new TypeError("[getDatesInRange] Expected a Date object or a date string");
  }

  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const us = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(value);
  if (!iso && !us) throw new RangeError("[getDatesInRange] Use YYYY-MM-DD or M-D-YYYY");

  const [year, month, day] = iso
    ? iso.slice(1).map(Number)
    : [Number(us[3]), Number(us[1]), Number(us[2])];

  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new RangeError(`[getDatesInRange] Invalid calendar date: ${value}`);
  }
  return date;
};

/**
 * Every calendar day from `startDate` to `endDate`, both included, as local-midnight Dates.
 * Returns an empty array when the start is after the end.
 *
 * @example
 * getDatesInRange("12-6-2026", "2026-12-08").map((d) => d.toLocaleDateString("en-US"));
 * // ["12/6/2026", "12/7/2026", "12/8/2026"]
 *
 * @param {Date | string} startDate - A Date, `YYYY-MM-DD`, or `M-D-YYYY`.
 * @param {Date | string} endDate - A Date, `YYYY-MM-DD`, or `M-D-YYYY`.
 * @returns {Date[]}
 */
export const getDatesInRange = (startDate, endDate) => {
  const current = toLocalDay(startDate);
  const end = toLocalDay(endDate);
  const dates = [];

  while (current <= end) {
    dates.push(new Date(current.getTime()));
    current.setDate(current.getDate() + 1);
    current.setHours(0, 0, 0, 0);
  }
  return dates;
};
