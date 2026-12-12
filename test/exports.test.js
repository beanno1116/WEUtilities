// Guards the public API so a missing or renamed export is caught before publishing.
import { expect, it } from "vitest";
import * as core from "../src/index.js";

it("exports every helper", () => {
  expect(Object.keys(core).sort()).toEqual([
    "boolOrNull", "calculatePercentChange", "capitalizeFirstLetter", "countOrNull", "getDatesInRange",
    "getHeatColor", "getLastPathSegment", "getRandomIntegerInclusive", "getUnit", "hasStoreId", "hasText",
    "hashString", "hexColorWithOpacity", "hslToHex", "isArray", "isBool", "isFunction", "isHTMLElement",
    "isNegative", "isNullOrUndefined", "isNumber", "isObject", "isObjectNullOrEmpty", "isString",
    "itemAtArrayIndex", "mergeObjects", "numberOrNull", "objectEqualObjet", "objectsEqual",
    "removeAllSpaces", "removeFromArray", "take", "textOrNull", "uuid",
  ].sort());
});
