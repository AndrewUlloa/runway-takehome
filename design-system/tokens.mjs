// Source of truth for the Runway Dev design tokens. Run `node design-system/build.mjs`
// after editing. Provenance for every group is in docs/developer-platform/design-system.md.
//
// Colors are OKLCH: lightness, chroma, hue, and opacity where there is any. Runway's
// app publishes hex, and every value here converts back to exactly that hex.
//
// Names mirror Runway's own design system ("Arche"): Runway's
// `--arche-color-bg-primary` is `--color-bg-primary` here, so values can be re-checked.

/** Theme colors as [light, dark]. Observed on app.runwayml.com unless listed in `proposed`. */
export const colors = {
  "bg-base": ["oklch(98.51% 0 0)", "oklch(0% 0 0)"],
  "bg-primary": ["oklch(100% 0 0)", "oklch(17.08% 0.0103 285.25)"],
  "bg-secondary": ["oklch(97.37% 0.0026 286.35)", "oklch(21.89% 0.0099 276.6)"],
  "bg-elevated": ["oklch(100% 0 0)", "oklch(24.97% 0.0173 275.25)"],
  "bg-tertiary": [
    "oklch(17% 0.0936 263.72 / 5.1%)",
    "oklch(81.04% 0.0964 278.82 / 6.7%)",
  ],
  "bg-inset": [
    "oklch(17% 0.0936 263.72 / 5.1%)",
    "oklch(81.04% 0.0964 278.82 / 6.7%)",
  ],
  "bg-hover": [
    "oklch(16.05% 0.0879 263.69 / 3.1%)",
    "oklch(81.04% 0.0964 278.82 / 6.7%)",
  ],
  "bg-selected": [
    "oklch(17% 0.0936 263.72 / 5.1%)",
    "oklch(88.2% 0.0583 278.74 / 11.8%)",
  ],
  "bg-inverse": ["oklch(32.16% 0.0231 281.56)", "oklch(97.37% 0.0026 286.35)"],
  "bg-danger-subtle": [
    "oklch(63.34% 0.225 19.18 / 10.2%)",
    "oklch(63.34% 0.225 19.18 / 14.9%)",
  ],
  "bg-info-subtle": [
    "oklch(60.3% 0.2147 264.82 / 10.2%)",
    "oklch(60.3% 0.2147 264.82 / 14.9%)",
  ],
  "bg-success-subtle": [
    "oklch(71.72% 0.1614 157.67 / 10.2%)",
    "oklch(71.72% 0.1614 157.67 / 14.9%)",
  ],
  "bg-warning-subtle": [
    "oklch(85.39% 0.1626 95.3 / 14.9%)",
    "oklch(85.39% 0.1626 95.3 / 14.9%)",
  ],
  "bg-scrim": ["oklch(0% 0 0 / 40%)", "oklch(0% 0 0 / 40%)"],
  "text-primary": [
    "oklch(32.16% 0.0231 281.56)",
    "oklch(97.37% 0.0026 286.35)",
  ],
  "text-secondary": [
    "oklch(41.31% 0.0251 279.25)",
    "oklch(76.2% 0.0114 280.41)",
  ],
  "text-tertiary": [
    "oklch(49.63% 0.0239 279.48)",
    "oklch(72.07% 0.013 280.99)",
  ],
  "text-placeholder": [
    "oklch(49.63% 0.0239 279.48)",
    "oklch(67.29% 0.0176 282.11)",
  ],
  "text-disabled": [
    "oklch(72.07% 0.013 280.99)",
    "oklch(49.63% 0.0239 279.48)",
  ],
  "text-faint": ["oklch(82.73% 0.007 277.14)", "oklch(49.63% 0.0239 279.48)"],
  "text-inverse": ["oklch(100% 0 0)", "oklch(17.08% 0.0103 285.25)"],
  "text-link": ["oklch(49.63% 0.0239 279.48)", "oklch(79.62% 0.0085 278.6)"],
  "text-accent": ["oklch(47.27% 0.29 269.14)", "oklch(69.58% 0.1536 267.88)"],
  "text-accent-on-selected": [
    "oklch(47.27% 0.29 269.14)",
    "oklch(78.37% 0.1058 266.18)",
  ],
  "text-on-accent": ["oklch(100% 0 0)", "oklch(100% 0 0)"],
  "text-danger": ["oklch(49.08% 0.1939 23.47)", "oklch(79.04% 0.0956 20.22)"],
  "text-info": ["oklch(50.04% 0.1304 264.46)", "oklch(78.96% 0.0947 264.37)"],
  "text-success": ["oklch(50.12% 0.1306 148.76)", "oklch(79% 0.0954 148.93)"],
  "text-warning": ["oklch(49.9% 0.1024 84.37)", "oklch(89.1% 0.0554 85.05)"],
  "border-default": ["oklch(0% 0 0 / 10.2%)", "oklch(100% 0 0 / 7.1%)"],
  "border-subtle": ["oklch(0% 0 0 / 5.1%)", "oklch(100% 0 0 / 5.1%)"],
  "border-strong": ["oklch(0% 0 0 / 10.2%)", "oklch(100% 0 0 / 10.2%)"],
  "border-focus": [
    "oklch(69.58% 0.1536 267.88 / 45.1%)",
    "oklch(69.58% 0.1536 267.88 / 54.9%)",
  ],
  "border-dropzone": [
    "oklch(67.29% 0.0176 282.11)",
    "oklch(61.93% 0.0196 278.84)",
  ],
  "action-primary": [
    "oklch(47.27% 0.29 269.14)",
    "oklch(54.25% 0.2459 268.82)",
  ],
  "action-secondary": ["oklch(100% 0 0)", "oklch(24.97% 0.0173 275.25)"],
  "action-danger": ["oklch(58.43% 0.2095 19.32)", "oklch(58.43% 0.2095 19.32)"],
  "action-disabled": [
    "oklch(97.37% 0.0026 286.35)",
    "oklch(24.97% 0.0173 275.25)",
  ],
  "action-overlay-hover": ["oklch(0% 0 0 / 10.2%)", "oklch(100% 0 0 / 10.2%)"],
  "action-overlay-pressed": ["oklch(0% 0 0 / 20%)", "oklch(0% 0 0 / 20%)"],
  "action-danger-overlay-hover": [
    "oklch(0% 0 0 / 10.2%)",
    "oklch(0% 0 0 / 10.2%)",
  ],
  "control-bg": ["oklch(100% 0 0)", "oklch(21.89% 0.0099 276.6)"],
  "control-bg-hover": ["oklch(98.51% 0 0)", "oklch(24.97% 0.0173 275.25)"],
  "control-bg-pressed": [
    "oklch(97.37% 0.0026 286.35)",
    "oklch(32.16% 0.0231 281.56)",
  ],
  "control-border": ["oklch(0% 0 0 / 10.2%)", "oklch(100% 0 0 / 7.1%)"],
  "control-border-hover": ["oklch(0% 0 0 / 10.2%)", "oklch(100% 0 0 / 10.2%)"],
  "control-track": [
    "oklch(91.9% 0.0042 271.37)",
    "oklch(24.97% 0.0173 275.25)",
  ],
  "control-off": ["oklch(88.95% 0.0054 286.29)", "oklch(32.16% 0.0231 281.56)"],
  "tab-selected": [
    "oklch(17% 0.0936 263.72 / 5.1%)",
    "oklch(32.16% 0.0231 281.56)",
  ],
  "status-success": ["oklch(74.02% 0.1999 150)", "oklch(74.02% 0.1999 150)"],
  "status-warning": [
    "oklch(85.97% 0.1721 89.73)",
    "oklch(85.97% 0.1721 89.73)",
  ],
  "status-error": ["oklch(58.06% 0.2303 24.02)", "oklch(58.06% 0.2303 24.02)"],
  "status-info": ["oklch(60.3% 0.2147 264.82)", "oklch(60.3% 0.2147 264.82)"],
  "focus-solid": ["oklch(47.27% 0.29 269.14)", "oklch(69.58% 0.1536 267.88)"],
  "control-border-accessible": [
    "oklch(61.93% 0.0196 278.84)",
    "oklch(67.29% 0.0176 282.11)",
  ],
  "chart-1": ["oklch(47.27% 0.29 269.14)", "oklch(61.16% 0.2023 268.15)"],
  "chart-2": ["oklch(60.1% 0.1399 40.93)", "oklch(69.98% 0.1246 40.66)"],
  "chart-3": ["oklch(41.07% 0.1091 294.15)", "oklch(79.03% 0.0947 243.19)"],
  "chart-4": ["oklch(59.95% 0.1399 329.5)", "oklch(59.95% 0.1399 329.5)"],
  "chart-5": ["oklch(41.1% 0.1101 40.85)", "oklch(89.1% 0.0554 85.05)"],
  "code-bg": ["oklch(97.37% 0.0026 286.35)", "oklch(21.89% 0.0099 276.6)"],
  "code-text": ["oklch(32.16% 0.0231 281.56)", "oklch(97.37% 0.0026 286.35)"],
  "code-comment": ["oklch(49.63% 0.0239 279.48)", "oklch(72.07% 0.013 280.99)"],
  "code-keyword": ["oklch(49.99% 0.1304 294.37)", "oklch(79.03% 0.095 294.39)"],
  "code-string": ["oklch(50.12% 0.1306 148.76)", "oklch(79% 0.0954 148.93)"],
  "code-function": [
    "oklch(50.04% 0.1304 264.46)",
    "oklch(78.96% 0.0947 264.37)",
  ],
  "code-number": ["oklch(49.97% 0.1296 40.79)", "oklch(79.04% 0.0954 40.15)"],
};

/**
 * Not observed as Runway semantics. Built from Runway palette steps for this project.
 * Light `text-placeholder` also differs: Runway uses #727482, which misses AA on gray surfaces.
 */
export const proposed = [
  "text-accent-on-selected",
  "action-danger-overlay-hover",
  "focus-solid",
  "control-border-accessible",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "code-bg",
  "code-text",
  "code-comment",
  "code-keyword",
  "code-string",
  "code-function",
  "code-number",
];

const ramp = (steps, values) =>
  Object.fromEntries(values.map((value, i) => [steps[i], value]));
const tint = [10, 20, 30, 40, 50, 60, 70, 80, 90, 95];

export const palette = {
  gray: ramp(
    Array.from({ length: 21 }, (_, i) => i * 10),
    [
      "oklch(100% 0 0)",
      "oklch(98.51% 0 0)",
      "oklch(97.37% 0.0026 286.35)",
      "oklch(95% 0.004 286.32)",
      "oklch(91.9% 0.0042 271.37)",
      "oklch(88.95% 0.0054 286.29)",
      "oklch(85.91% 0.0068 286.25)",
      "oklch(82.73% 0.007 277.14)",
      "oklch(79.62% 0.0085 278.6)",
      "oklch(76.2% 0.0114 280.41)",
      "oklch(72.07% 0.013 280.99)",
      "oklch(67.29% 0.0176 282.11)",
      "oklch(61.93% 0.0196 278.84)",
      "oklch(56.21% 0.0216 279.22)",
      "oklch(49.63% 0.0239 279.48)",
      "oklch(41.31% 0.0251 279.25)",
      "oklch(32.16% 0.0231 281.56)",
      "oklch(24.97% 0.0173 275.25)",
      "oklch(21.89% 0.0099 276.6)",
      "oklch(17.08% 0.0103 285.25)",
      "oklch(0% 0 0)",
    ],
  ),
  brand: ramp(
    [10, 20, 30, 40, 50, 55, 60, 70, 80, 90],
    [
      "oklch(10.92% 0.0694 273.54)",
      "oklch(20.54% 0.1304 269.89)",
      "oklch(29.85% 0.1902 269.53)",
      "oklch(38.13% 0.244 269.2)",
      "oklch(47.27% 0.29 269.14)",
      "oklch(54.25% 0.2459 268.82)",
      "oklch(61.16% 0.2023 268.15)",
      "oklch(69.58% 0.1536 267.88)",
      "oklch(78.37% 0.1058 266.18)",
      "oklch(88.85% 0.0526 262.69)",
    ],
  ),
  aqua: ramp(tint, [
    "oklch(17.03% 0.0344 241.53)",
    "oklch(23.83% 0.0582 243.5)",
    "oklch(32% 0.0778 243.29)",
    "oklch(41.04% 0.0986 242.65)",
    "oklch(50.03% 0.1209 242.97)",
    "oklch(59.91% 0.1399 243.09)",
    "oklch(69.93% 0.1256 243.54)",
    "oklch(79.03% 0.0947 243.19)",
    "oklch(89.02% 0.0552 242.62)",
    "oklch(95.01% 0.0245 242.34)",
  ]),
  blue: ramp(tint, [
    "oklch(17.11% 0.0353 264.77)",
    "oklch(24.08% 0.0585 264.28)",
    "oklch(32.01% 0.0855 265.06)",
    "oklch(41.07% 0.1088 264.42)",
    "oklch(50.04% 0.1304 264.46)",
    "oklch(59.97% 0.1397 264.75)",
    "oklch(69.92% 0.1251 264.52)",
    "oklch(78.96% 0.0947 264.37)",
    "oklch(88.96% 0.0534 264.25)",
    "oklch(95.08% 0.0232 264.46)",
  ]),
  green: ramp(tint, [
    "oklch(16.8% 0.034 149.81)",
    "oklch(24.1% 0.0606 148.74)",
    "oklch(31.96% 0.0852 148.81)",
    "oklch(41.04% 0.1099 148.97)",
    "oklch(50.12% 0.1306 148.76)",
    "oklch(59.9% 0.1397 148.62)",
    "oklch(70.07% 0.1255 148.7)",
    "oklch(79% 0.0954 148.93)",
    "oklch(88.92% 0.0542 148.42)",
    "oklch(94.91% 0.0244 147.29)",
  ]),
  magenta: ramp(tint, [
    "oklch(16.86% 0.0354 357.99)",
    "oklch(24.04% 0.0604 358.32)",
    "oklch(32.03% 0.0844 357.57)",
    "oklch(41.09% 0.1101 357.35)",
    "oklch(50.1% 0.1303 357.37)",
    "oklch(60.08% 0.1401 357.38)",
    "oklch(70.11% 0.1249 357.55)",
    "oklch(79.03% 0.0955 357.35)",
    "oklch(88.91% 0.0552 356.76)",
    "oklch(95.03% 0.0252 359.14)",
  ]),
  orange: ramp(tint, [
    "oklch(17.12% 0.0348 42.95)",
    "oklch(23.91% 0.0606 40.57)",
    "oklch(31.91% 0.085 40.45)",
    "oklch(41.1% 0.1101 40.85)",
    "oklch(49.97% 0.1296 40.79)",
    "oklch(60.1% 0.1399 40.93)",
    "oklch(69.98% 0.1246 40.66)",
    "oklch(79.04% 0.0954 40.15)",
    "oklch(88.91% 0.0556 40.51)",
    "oklch(94.9% 0.0249 39.36)",
  ]),
  pink: ramp(tint, [
    "oklch(16.98% 0.0367 329.47)",
    "oklch(23.88% 0.0606 328.65)",
    "oklch(31.96% 0.0854 330.1)",
    "oklch(41.06% 0.11 329.36)",
    "oklch(50.1% 0.1305 329.45)",
    "oklch(59.95% 0.1399 329.5)",
    "oklch(70% 0.1245 329.26)",
    "oklch(79.01% 0.0939 329.45)",
    "oklch(88.93% 0.0557 328.86)",
    "oklch(95.07% 0.0252 329.72)",
  ]),
  purple: ramp(tint, [
    "oklch(16.95% 0.035 293.12)",
    "oklch(23.83% 0.0599 294.37)",
    "oklch(31.95% 0.0849 294.25)",
    "oklch(41.07% 0.1091 294.15)",
    "oklch(49.99% 0.1304 294.37)",
    "oklch(59.98% 0.139 294.2)",
    "oklch(69.95% 0.1249 294.16)",
    "oklch(79.03% 0.095 294.39)",
    "oklch(88.89% 0.0551 294.42)",
    "oklch(95.07% 0.0242 293.59)",
  ]),
  red: ramp(tint, [
    "oklch(17.06% 0.0336 21.21)",
    "oklch(24.01% 0.0609 19.75)",
    "oklch(31.97% 0.0847 20.16)",
    "oklch(41% 0.1101 19.67)",
    "oklch(49.99% 0.1303 19.5)",
    "oklch(59.97% 0.1408 19.56)",
    "oklch(70.01% 0.124 20.09)",
    "oklch(79.04% 0.0956 20.22)",
    "oklch(88.96% 0.0545 19.63)",
    "oklch(94.95% 0.0252 17.6)",
  ]),
  teal: ramp(tint, [
    "oklch(16.91% 0.0289 194.77)",
    "oklch(23.95% 0.0409 194.77)",
    "oklch(31.94% 0.0544 196.65)",
    "oklch(41.03% 0.07 194.77)",
    "oklch(50.02% 0.0853 195.84)",
    "oklch(60.09% 0.1024 195.62)",
    "oklch(70.03% 0.1194 195.47)",
    "oklch(79.06% 0.0952 195.4)",
    "oklch(89.06% 0.0551 194.79)",
    "oklch(94.97% 0.0251 196.74)",
  ]),
  yellow: ramp(tint, [
    "oklch(16.98% 0.0348 86.19)",
    "oklch(24.03% 0.0493 84.86)",
    "oklch(31.86% 0.0654 84.14)",
    "oklch(41.01% 0.084 85.23)",
    "oklch(49.9% 0.1024 84.37)",
    "oklch(60.03% 0.1231 84.74)",
    "oklch(69.92% 0.1246 84.53)",
    "oklch(79.02% 0.0946 84.46)",
    "oklch(89.1% 0.0554 85.05)",
    "oklch(95.06% 0.0253 86.87)",
  ]),
};

/**
 * Colors for the drawn artwork only, from docs.dev.runwayml.com. Not in tokens.css.
 * Each list runs from dark to light.
 */
export const artwork = {
  amber: [
    "oklch(27.03% 0.0563 60.54)",
    "oklch(65.6% 0.1379 65.69)",
    "oklch(85.9% 0.1065 71.03)",
    "oklch(95.93% 0.0424 84.58)",
  ],
  rust: "oklch(50.17% 0.1515 36.74)",
  coral: [
    "oklch(24.16% 0.0783 19.03)",
    "oklch(58.44% 0.2016 32.21)",
    "oklch(72.85% 0.1708 36.45)",
    "oklch(92.78% 0.0413 50.59)",
  ],
};

/** [font size px, line height px]. */
export const text = {
  caption: [11, 16],
  tertiary: [12, 18],
  secondary: [13, 20],
  primary: [14, 22],
  title: [16, 26],
  "heading-5": [20, 28],
  "heading-4": [24, 32],
  "heading-3": [28, 36],
  "heading-2": [32, 40],
  "heading-1": [36, 44],
  prose: [16, 28],
  "display-2": [48, 53],
};

/** Runway uses 400 body, 500 emphasis, 600 strong. */
export const weight = { normal: 400, medium: 500, semibold: 600 };
export const tracking = {
  heading: "-0.02em",
  display: "-0.025em",
  overline: "0.08em",
};
/** The only place to change the font families. Paper uses its own names below. */
const sans = '"Geist Sans", "Inter"';
const mono = '"Geist Mono"';
export const font = {
  sans: `${sans}, system-ui, sans-serif`,
  mono: `${mono}, ui-monospace, "SF Mono", Menlo, monospace`,
};
/** Geist has no Japanese or Korean glyphs, so these fonts follow it for those languages. */
export const localeFont = {
  ja: `${sans}, "Noto Sans JP", "Hiragino Sans", "Yu Gothic", system-ui, sans-serif`,
  ko: `${sans}, "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif`,
};
/** Family names Paper resolves. */
export const paperFont = { sans: "Geist", mono: "Geist Mono" };

export const spacing = [1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64];
/**
 * Page layout spacing that grows with the window: [phone, desktop] pixels.
 * Values move in a straight line between these window widths and stop at both ends.
 */
export const fluidRange = [384, 1152];
export const fluidSpacing = {
  gutter: [16, 24],
  "gutter-half": [8, 12],
  "section-gap": [32, 40],
  "stack-gap": [12, 16],
  "column-gap": [32, 64],
  "panel-padding": [16, 20],
  "page-block": [24, 48],
};
/** Text that grows the same way: size and line height, each [phone, desktop]. */
export const fluidText = {
  "page-title": [
    [32, 36],
    [40, 44],
  ],
};
/** The window widths of our Paper boards. */
export const boards = { mobile: 390, tablet: 768, desktop: 1440 };
/** The pixel value at one window width. Paper boards round to a whole pixel. */
export const fluidAt = ([min, max], width) => {
  const [from, to] = fluidRange;
  const progress = Math.min(1, Math.max(0, (width - from) / (to - from)));
  return min + (max - min) * progress;
};
export const radius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  "2xl": 14,
  "3xl": 16,
  modal: 20,
  full: 9999,
};
export const breakpoint = { sm: 640, md: 768, lg: 1024, xl: 1280 };
export const container = {
  menu: 240,
  sidenav: 240,
  dialog: 360,
  drawer: 400,
  toast: 480,
  modal: 640,
  prose: 720,
};
export const size = {
  "control-s": 28,
  "control-m": 32,
  "control-l": 40,
  "touch-target": 44,
  "nav-item": 36,
  "sidenav-collapsed": 48,
  "docs-header": 72,
  "docs-header-mobile": 56,
  icon: 16,
};

export const motion = {
  "duration-fast": "120ms",
  "duration-base": "180ms",
  "duration-reveal": "450ms",
  "ease-standard": "cubic-bezier(0.2, 0, 0, 1)",
  "ease-out-soft": "cubic-bezier(0, 0, 0.58, 1)",
  "ease-in-out-soft": "cubic-bezier(0.45, 0, 0.55, 1)",
};

// Options for the Motion library. CSS can't express these, so they are only in tokens.json.
export const spring = {
  swap: { type: "spring", visualDuration: 0.22, bounce: 0.12 },
};

export const shadow = {
  xs: ["0 1px 2px oklch(18.81% 0.006 285.81 / 3.9%)"],
  sm: [
    "0 1px 2px oklch(18.81% 0.006 285.81 / 3.9%), 0 2px 8px oklch(18.81% 0.006 285.81 / 3.9%)",
  ],
  md: ["0 1px 2px oklch(0% 0 0 / 3.9%), 0 6px 16px oklch(0% 0 0 / 3.9%)"],
  lg: [
    "0 1px 2px oklch(18.81% 0.006 285.81 / 3.9%), 0 8px 24px oklch(18.81% 0.006 285.81 / 7.8%)",
    "0 1px 2px oklch(0% 0 0 / 30.2%), 0 8px 24px oklch(0% 0 0 / 40%)",
  ],
  float: [
    "0 0 0 1px oklch(0% 0 0 / 5.9%), 0 1px 2px oklch(0% 0 0 / 5.1%), 0 4px 7px oklch(0% 0 0 / 3.1%), 0 8px 12px oklch(0% 0 0 / 3.9%)",
    "0 1px 2px oklch(0% 0 0 / 10.2%), 0 4px 8px oklch(0% 0 0 / 18%), 0 8px 32px oklch(0% 0 0 / 10.2%)",
  ],
};

/** Text pairs checked for WCAG AA (4.5) and UI pairs (3) by build.mjs. */
export const contrast = [
  ...[
    "primary",
    "secondary",
    "tertiary",
    "placeholder",
    "link",
    "accent",
  ].flatMap((t) =>
    ["base", "primary", "secondary", "elevated"].map((b) => [
      `text-${t}`,
      `bg-${b}`,
      4.5,
    ]),
  ),
  ...["danger", "info", "success", "warning"].flatMap((s) => [
    [`text-${s}`, "bg-primary", 4.5],
    [`text-${s}`, `bg-${s}-subtle`, 4.5],
  ]),
  ["text-on-accent", "action-primary", 4.5],
  ["text-on-accent", "action-danger", 4.5],
  ["border-focus", "bg-primary", 3],
  ["focus-solid", "bg-primary", 3],
  ["focus-solid", "bg-secondary", 3],
  ["control-border", "bg-primary", 3],
  ["control-border-accessible", "bg-primary", 3],
  ["control-border-accessible", "bg-secondary", 3],
  ...["text", "comment", "keyword", "string", "function", "number"].map((c) => [
    `code-${c}`,
    "code-bg",
    4.5,
  ]),
  ...[1, 2, 3, 4, 5].flatMap((n) => [
    [`chart-${n}`, "bg-primary", 3],
    [`chart-${n}`, "bg-secondary", 3],
  ]),
  // Pairs the shared Paper components use.
  ["text-primary", "bg-danger-subtle", 4.5],
  ["text-primary", "bg-info-subtle", 4.5],
  ["text-primary", "bg-success-subtle", 4.5],
  ["text-primary", "bg-warning-subtle", 4.5],
  ["text-primary", "bg-selected", 4.5],
  ["text-secondary", "bg-inset", 4.5],
  ["text-tertiary", "action-disabled", 4.5],
  ["text-placeholder", "control-bg", 4.5],
  ["text-inverse", "bg-inverse", 4.5],
  ["focus-solid", "bg-elevated", 3],
  ["control-border-accessible", "bg-elevated", 3],
  ["chart-1", "bg-elevated", 3],
];
