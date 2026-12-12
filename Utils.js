import DateUtility from "./DateUtils";
import Format from "./Format";

export const capitalizeFirstLetter = (str) => {
  if (!str) return str; // Handles empty strings safely
  return str.charAt(0).toUpperCase() + str.slice(1);
}


export const removeFromArray = (arr,item) => {
  try {
    if (!Array.isArray(arr)) throw new TypeError(`[Utils] [removeFromArray] [ERROR] parameter arr not of type array`)
      
  } catch (error) {
    
  }
}

export const uuid = (prefix) => {
  var text = prefix || "";
  var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-";

  for (var i = 0; i < 64; i++)
    text += possible.charAt(Math.floor(Math.random() * possible.length));

  return text;
}

export const handleZeroValue = (value) => {
  
  if (value === undefined || value === null) return "";
  if (value === "") return "0.00";

  if (parseFloat(value) === 0.00 || parseFloat(value) === 0) return Format.stringAsMoney(parseFloat(value));
  
  return Format.stringAsMoney(value);
}

export const take = function* (n,iterable){
  for (let item of iterable){
    if (n <= 0) return;
    n--;
    yield item;
  }
}

export const calculatePercentChange = (value,changeValue) => {
  
  let pct = ((changeValue - value) / value) * 100;
  
  return ((changeValue - value) / value) * 100;
}

export const hashString = (string,prefix) => {
  try {
    let stringToHash = prefix ? `${prefix}_${string}` : string;
    let hash = 0;
    for (let i = 0; i < stringToHash.length; i++){
      let code = stringToHash.charCodeAt(i);
      hash = ((hash << 5) - hash) + code;
      hash = hash & hash;
    }
    return Math.abs(hash);
  } catch (error) {
    
  }
}


export const hasText = value =>
  typeof value === 'string' && value.trim().length > 0;


export const hasStoreId = value =>
  hasText(value) || (typeof value === 'number' && Number.isFinite(value));


export const removeAllSpaces = (string) => {
  return string.replace(/ /g, '');
}

export const isNullOrUndefined = (value) => {
  return (value === undefined || value === null) ? true : false;
}

export const isFunction = (param) => {
  try {
    
    if (isNullOrUndefined(param)) return false;
    let tempStr = Object.prototype.toString.call(param);
    let temp = (Object.prototype.toString.call(param) === '[object Function]');
    if (typeof param === 'function' || Object.prototype.toString.call(param) === '[object Function]') return true;
    return false;
  } catch (error) {
   console.error(`[ERROR] [Utils] [isFunction] - ${error.message}`);
   return false;
  }
}


/**
 * First checks typeof, then self-equality to make sure it is
 * not NaN, then to make sure it is not Infinity or -Infinity.
 *
 * @param {*} value - The value to check
 * @return {boolean} Whether that value is a number
 */
export const isNumber = (value) => {
  try {
    if (typeof value !== "number") return false;
    if (value !== Number(value)) return false;
    if (value === Infinity || value === !Infinity) return false;
    return true;
  } catch (error) {
   console.error(`[ERROR] [Utils] [isNumber] - ${error.message}`);
  }
}
export const isArray = (value) => {
  return Array.isArray(value);
}
export const isObject = (value) => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export const isString = (value) => {
  if (typeof value === "string" || value instanceof String) return true;
  return false;
}
export const isBool = (value) => {
  if (isNullOrUndefined(value)) throw new Error("parameter cannot be null or undefined");
  return (typeof value === 'boolean');
}
export const isNegative = (value) => {
  try {
    if (isNumber(value)){
      return value < 0;
    }
    throw new Error(`the value parameter is not of type number`);
  } catch (error) {
   console.error(`[ERROR] [Utils] [isNegative(value)] - ${error.message}`);
  }
}
export const isObjectNullOrEmpty = (obj) => {
  try {
    if (!isObject(obj)) throw new Error("obj parameter is not of type object");

    if (obj === null || obj === undefined) return false;

    if (Object.keys(obj).length === 0) return false;

    return true;

  } catch (error) {
   console.error(`[ERROR] [Utils] [isObjectNullOrEmpty] - ${error.message}`);
  }
}
export const isHTMLElement = (obj) => {
  try {
    return obj instanceof HTMLElement;
  } catch (error) {
   console.error(`[ERROR] [Utils] [isHTMLElement] - ${error.message}`);
  }
}


// Safe Access Methods

export const numberOrNull = (value) => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value !== 'string') return null;

  const text = value.trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;

  const number = Number(text);
  return Number.isFinite(number) ? number : null;
}
export const countOrNull = (value) => {
  const count = numberOrNull(value);
  return Number.isSafeInteger(count) && count >= 0 ? count : null;
}
export const textOrNull = (value) => {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
}
export const dateOrNull = (value) => {
  if (!(value instanceof Date) && textOrNull(value) === null) return null;

  const date = DateUtility.createDate(value);
  return date instanceof Date && Number.isFinite(date.getTime()) ? date : null;
}
export const boolOrNull = (value) => {
  return (typeof value === 'boolean' || value instanceof Boolean) ? value : null;
}



function getDatesInRange(startDate, endDate) {
  function toLocalDay(value) {
    if (value instanceof Date) {
      const date = new Date(value.getTime());

      if (Number.isNaN(date.getTime())) {
        throw new RangeError("Invalid Date object.");
      }

      date.setHours(0, 0, 0, 0);
      return date;
    }

    if (typeof value !== "string") {
      throw new TypeError("Expected a Date object or a date string.");
    }

    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    const us = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(value);

    if (!iso && !us) {
      throw new RangeError("Use YYYY-MM-DD or M-D-YYYY.");
    }

    const [year, month, day] = iso
      ? iso.slice(1).map(Number)
      : [Number(us[3]), Number(us[1]), Number(us[2])];

    const date = new Date(0);
    date.setFullYear(year, month - 1, day);
    date.setHours(0, 0, 0, 0);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      throw new RangeError(`Invalid calendar date: ${value}`);
    }

    return date;
  }

  const current = toLocalDay(startDate);
  const end = toLocalDay(endDate);
  const dates = [];

  while (current <= end) {
    dates.push(new Date(current.getTime()));
    current.setDate(current.getDate() + 1);
    current.setHours(0, 0, 0, 0);
  }

  return dates;
}

const dates = getDatesInRange("12-6-2026", "2026-12-08");

dates.map(date => date.toLocaleDateString("en-US"));
// ["12/6/2026", "12/7/2026", "12/8/2026"]



export const getLastPathSegment = () => {
  try {
    return window.location.pathname.split('/').filter(Boolean).pop() || "";
  } catch (error) {
   console.error(`[ERROR] [Utils] [getFinalPath] - ${error.message}`);
   return "";
  }
}

export const itemAtArrayIndex = (array,index) => {
  try {
    if (!Array.isArray(array)) throw new Error("paramter not of type array");
    if (array.length > index){
      return array[index];
    }
    return []
  } catch (error) {
   console.error(`[ERROR] [Utils] [itemAtArrayIndex] - ${error.message}`);
  }
}


const formatCurrency = value =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);


  
/**
 * Returns a random integer within the inclusive range from `min` to `max`.
 *
 * The lower bound is rounded up with `Math.ceil(min)` and the upper bound is
 * rounded down with `Math.floor(max)`.
 *
 * Intended for non-security-sensitive randomness only. Callers should pass
 * finite numeric values where the rounded minimum is less than or equal to the
 * rounded maximum. Invalid values such as `NaN`, `Infinity`, or `min > max`
 * should be handled before calling or validated inside this function.
 *
 * @param {number} [min=0] - Inclusive lower bound.
 * @param {number} [max=10] - Inclusive upper bound.
 * @returns {number} A random integer in the inclusive range, or `-1` if an unexpected error is caught.
 */
export const getRandomIntegerInclusive = (min = 0, max = 10) => {
  try {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);

    if (!Number.isFinite(min) || !Number.isFinite(max)) throw new Error(`min and max values must be finite values`);
    if (minCeiled > maxFloored) throw new Error(`min value cannot be greater that max value`);

    return Math.floor(Math.random() * (maxFloored - minCeiled + 1)) + minCeiled;
  } catch (error) {
   console.error(`[ERROR] [Utils] [getRandomIntegerInclusive(min,max)] - ${error.message}`);
  }
}


const hslToHex = (h, s, l) => {
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;

  let r = 0, g = 0, b = 0;

  if (h < 60)      [r, g, b] = [c, x, 0];
  else if (h < 120)[r, g, b] = [x, c, 0];
  else if (h < 180)[r, g, b] = [0, c, x];
  else if (h < 240)[r, g, b] = [0, x, c];
  else if (h < 300)[r, g, b] = [x, 0, c];
  else             [r, g, b] = [c, 0, x];

  const toHex = n =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
export const hexColorWithOpacity = (hex, opacity) => {
  const cleanHex = hex.replace("#", "");

  const alpha = Math.round(opacity * 255)
    .toString(16)
    .padStart(2, "0");

  return `#${cleanHex}${alpha}`;
}

export const getHeatColor = (index, total) => {
  const startHue = 6;      // close to #ff5b4f
  const endHue = 120;      // green

  const hue = startHue + ((endHue - startHue) * index) / (total - 1);

  return hslToHex(hue, 100, 65);
}


export const objectEqualObjet = (obj1,obj2,byReference=false) => {
  try {
    if (byReference) obj1 === obj2;
    if (Object.keys(obj1).length !== Object.keys(obj2).length) return false;
    
  } catch (error) {
    console.error(error.message);
  }
}

export const mergeObjects = (mergee={},merger={}) => {
  if (!isObject(mergee) || !isObject(merger)) return null;
  const mergedObject = Object.assign({},structuredClone(mergee),structuredClone(merger));
  return mergedObject;
}


export const getUnit = (unitValue) => {
  return unitValue.toString().includes(".") ? "unit/lbs":"units";
}
