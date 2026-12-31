// Turns an OKLCH color into hex, for places that can't read OKLCH.
const COLOR = /oklch\(([\d.]+)% ([\d.]+) ([\d.]+)(?: \/ ([\d.]+)%)?\)/g;

// OKLCH to linear sRGB, from https://www.w3.org/TR/css-color-4/#color-conversion-code
const toLinear = (lightness, chroma, hue) => {
  const angle = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(angle);
  const b = chroma * Math.sin(angle);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

const byte = (value) =>
  Math.round(Math.min(1, Math.max(0, value)) * 255)
    .toString(16)
    .padStart(2, "0");
const encode = (c) =>
  c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;

/** Replaces every OKLCH color in a string with hex. */
export const toHex = (value) =>
  value.replace(COLOR, (_, l, c, h, alpha) => {
    const channels = toLinear(l / 100, Number(c), Number(h));
    return `#${channels.map((n) => byte(encode(n))).join("")}${alpha ? byte(alpha / 100) : ""}`;
  });
