// Measures a page against the design tokens (see docs/developer-platform/visual-review.md).
// Usage: node scripts/visual-audit.mjs <url or .html> <tokens.mjs> [--widths 390,768,1440] [--themes light,dark] [--shots dir]
// Exits 1 when anything is off token. Add data-audit-skip to art, media and embeds.
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const [target, tokenPath, ...rest] = process.argv.slice(2);
if (!(target && tokenPath)) {
  console.error(
    "Usage: visual-audit.mjs <url or .html> <tokens.mjs> [options]",
  );
  process.exit(2);
}
const option = (name, fallback) => {
  const at = rest.indexOf(`--${name}`);
  return at < 0 ? fallback : rest[at + 1];
};
const url = existsSync(target) ? pathToFileURL(resolve(target)).href : target;
const tokens = await import(pathToFileURL(resolve(tokenPath)).href);
const widths = option("widths", "390,768,1440").split(",").map(Number);
const themes = option("themes", "light,dark").split(",");
const shots = option("shots");

/** Runs in the page. Returns one row per off-token value. */
function measure({ colors, pairs, spacing, radii, heights, weights }) {
  const found = [];
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  // Paint each color so that rgb(), oklch() and color-mix() all compare as sRGB.
  const rgba = (value) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    return [...context.getImageData(0, 0, 1, 1).data];
  };
  const allowed = colors.map(rgba);
  // Premultiplied storage rounds faint colors, so the tolerance grows as alpha falls.
  const onToken = (value) => {
    const [r, g, b, a] = rgba(value);
    return allowed.some(
      (t) =>
        Math.abs(t[3] - a) <= 1 &&
        [r, g, b].every(
          (c, i) => Math.abs(c - t[i]) <= Math.ceil(255 / Math.max(a, 1)),
        ),
    );
  };
  const near = (list, value) => list.some((v) => Math.abs(v - value) < 0.05);
  const name = (el) => {
    const label = (el.getAttribute("aria-label") || el.textContent || "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 32);
    return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""} "${label}"`;
  };
  const add = (el, check, what, value) =>
    found.push({ check, element: name(el), what, value });

  for (const el of document.body.querySelectorAll("*")) {
    if (el.closest("[data-audit-skip], svg, script, style, template")) {
      continue;
    }
    const box = el.getBoundingClientRect();
    if (box.width <= 1 || box.height <= 1 || !el.checkVisibility()) {
      continue;
    }
    const css = getComputedStyle(el);
    const hasText = [...el.childNodes].some(
      (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim(),
    );
    if (hasText) {
      const size = Number.parseFloat(css.fontSize);
      const line = Number.parseFloat(css.lineHeight);
      if (
        !pairs.some(
          ([s, l]) => Math.abs(s - size) < 0.05 && Math.abs(l - line) < 0.05,
        )
      ) {
        add(el, "V2", "size/line", `${size}/${line || css.lineHeight}`);
      }
      if (!weights.includes(Number(css.fontWeight))) {
        add(el, "V2", "weight", css.fontWeight);
      }
      if (!/^"?Geist/.test(css.fontFamily)) {
        add(el, "V2", "font", css.fontFamily);
      }
      if (!onToken(css.color)) {
        add(el, "V1", "color", css.color);
      }
    }
    if (rgba(css.backgroundColor)[3] > 0 && !onToken(css.backgroundColor)) {
      add(el, "V1", "background", css.backgroundColor);
    }
    const toggle = el.matches("[role=switch], [role=checkbox], [role=radio]");
    const control =
      !toggle &&
      (el.matches("button, select, [role=button], [role=combobox]") ||
        (el.matches("input") && !/checkbox|radio|range|file/.test(el.type)));
    for (const side of ["Top", "Right", "Bottom", "Left"]) {
      const border = css[`border${side}Color`];
      const visible =
        Number.parseFloat(css[`border${side}Width`]) && rgba(border)[3] > 0;
      if (visible && !onToken(border)) {
        add(el, "V1", `border-${side.toLowerCase()}`, border);
      }
      const padding = Number.parseFloat(css[`padding${side}`]);
      // Small controls use 10 px side padding, which is not a layout spacing step.
      if (!(near(spacing, padding) || (control && padding === 10))) {
        add(el, "V3", `padding-${side.toLowerCase()}`, `${padding}px`);
      }
    }
    for (const gap of ["rowGap", "columnGap"]) {
      const value = Number.parseFloat(css[gap]);
      if (value && !near(spacing, value)) {
        add(el, "V3", gap, css[gap]);
      }
    }
    for (const corner of ["TopLeft", "TopRight", "BottomRight", "BottomLeft"]) {
      const value = css[`border${corner}Radius`];
      const radius = Number.parseFloat(value);
      const pill = value.includes("%") || radius >= box.height / 2;
      if (radius && !pill && !near(radii, radius)) {
        add(el, "V6", `radius ${corner}`, value);
        break;
      }
    }
    if (control && !near(heights, box.height)) {
      add(el, "V5", "height", `${Math.round(box.height * 100) / 100}px`);
    }
    if (box.right > innerWidth + 0.5) {
      let parent = el.parentElement;
      while (
        parent &&
        !/auto|scroll|hidden|clip/.test(getComputedStyle(parent).overflowX)
      ) {
        parent = parent.parentElement;
      }
      if (!parent || parent === document.body) {
        add(
          el,
          "V10",
          "past right edge",
          `${Math.round(box.right - innerWidth)}px`,
        );
      }
    }
  }
  return found;
}

const browser = await chromium.launch();
let total = 0;
for (const theme of themes) {
  const index = theme === "light" ? 0 : 1;
  const expected = {
    colors: Object.values(tokens.colors).map((pair) => pair[index]),
    pairs: Object.values(tokens.text),
    weights: Object.values(tokens.weight),
    spacing: [0, ...tokens.spacing],
    radii: Object.values(tokens.radius),
    heights: ["control-s", "control-m", "control-l", "nav-item"].map(
      (key) => tokens.size[key],
    ),
  };
  for (const width of widths) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      colorScheme: theme,
      reducedMotion: "reduce",
      deviceScaleFactor: 2,
    });
    await page.goto(url, { waitUntil: "load" });
    await page.evaluate(async (value) => {
      document.documentElement.dataset.theme = value;
      await document.fonts.ready;
    }, theme);
    const rows = await page.evaluate(measure, expected);
    total += rows.length;
    console.log(`\n${theme} ${width}px: ${rows.length} off token`);
    const grouped = new Map();
    for (const { check, what, value, element } of rows) {
      const key = `${check} ${what} ${value}`;
      grouped.set(key, [...(grouped.get(key) ?? []), element]);
    }
    for (const [key, elements] of [...grouped].sort()) {
      console.log(`  ${key}  x${elements.length}  ${elements[0]}`);
    }
    if (shots) {
      await page.screenshot({
        path: `${shots}/${width}-${theme}.png`,
        fullPage: true,
      });
    }
    await page.close();
  }
}
await browser.close();
process.exitCode = total ? 1 : 0;
