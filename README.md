# @weutilities/core

Everyday JavaScript helpers for browser and Node apps. ESM only, with TypeScript
types generated from JSDoc.

## Install

```sh
npm install @weutilities/core
```

## Use

```js
import { isNumber, numberOrNull } from "@weutilities/core";
import { getHeatColor } from "@weutilities/core/color"; // or import one module
```

| Module | What's in it |
| --- | --- |
| `is` | Type checks that always return a boolean (`isNumber`, `isObject`, `hasText`, ...) |
| `safe` | Parse to a clean value or `null` (`numberOrNull`, `countOrNull`, `textOrNull`, `boolOrNull`) |
| `string` | `capitalizeFirstLetter`, `removeAllSpaces`, `hashString`, `uuid` |
| `number` | `calculatePercentChange`, `getRandomIntegerInclusive`, `getUnit` |
| `array` | `removeFromArray`, `itemAtArrayIndex`, `take` |
| `object` | `objectsEqual`, `mergeObjects` |
| `color` | `hslToHex`, `hexColorWithOpacity`, `getHeatColor` |
| `date` | `getDatesInRange` |
| `browser` | `getLastPathSegment`, `isHTMLElement` (safe to import in Node) |

Error rule: `is*` checks never throw, `*OrNull` helpers return `null`, and other
helpers throw a `TypeError` when given the wrong type of input.

## Develop

```sh
npm install          # installs TypeScript for type generation
npm test             # runs the Vitest suite (Node and happy-dom)
npm run build:types  # writes .d.ts files to types/
npm pack             # runs tests, builds types, and creates a .tgz you can install in an app
```

Requires Node 20 or newer.

## License

MIT
