/**
 * Converts HSL to a `#rrggbb` hex string.
 * @param {number} h - Hue, 0 to 360.
 * @param {number} s - Saturation, 0 to 100.
 * @param {number} l - Lightness, 0 to 100.
 * @returns {string}
 */
export const hslToHex = (h, s, l) => {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  const toHex = (n) => Math.round((n + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

/**
 * Adds an alpha channel to a 6-digit hex color, e.g. `("#ff0000", 0.5)` gives `"#ff000080"`.
 * @param {string} hex - `#rrggbb` or `rrggbb`. A 3-digit `#rgb` is expanded first.
 * @param {number} opacity - 0 to 1 (clamped).
 * @returns {string}
 */
export const hexColorWithOpacity = (hex, opacity) => {
  let clean = hex.replace("#", "");
  if (clean.length === 3) clean = [...clean].map((ch) => ch + ch).join("");
  const alpha = Math.round(Math.min(1, Math.max(0, opacity)) * 255)
    .toString(16)
    .padStart(2, "0");
  return `#${clean}${alpha}`;
};

/**
 * A red-to-green heat color for position `index` out of `total` items (0 is red, last is green).
 * @param {number} index
 * @param {number} total
 * @returns {string}
 */
export const getHeatColor = (index, total) => {
  const startHue = 6; // close to #ff5b4f
  const endHue = 120; // green
  const ratio = total > 1 ? index / (total - 1) : 0;
  return hslToHex(startHue + (endHue - startHue) * ratio, 100, 65);
};
