// Source of truth for the Runway Dev design tokens. Run `node design-system/build.mjs`
// after editing. Provenance for every group is in docs/developer-platform/design-system.md.
//
// Names mirror Runway's own design system ("Arche"): Runway's
// `--arche-color-bg-primary` is `--color-bg-primary` here, so values can be re-checked.

/** Theme colors as [light, dark]. Observed on app.runwayml.com unless listed in `proposed`. */
export const colors = {
  "bg-base": ["#fafafa", "#000000"],
  "bg-primary": ["#ffffff", "#0f0f14"],
  "bg-secondary": ["#f6f6f8", "#191a1f"],
  "bg-elevated": ["#ffffff", "#1f212a"],
  "bg-tertiary": ["#0007370d", "#b3bbff11"],
  "bg-inset": ["#0007370d", "#b3bbff11"],
  "bg-hover": ["#00063208", "#b3bbff11"],
  "bg-selected": ["#0007370d", "#cfd5ff1e"],
  "bg-inverse": ["#31323f", "#f6f6f8"],
  "bg-danger-subtle": ["#f433501a", "#f4335026"],
  "bg-info-subtle": ["#3f74ff1a", "#3f74ff26"],
  "bg-success-subtle": ["#21c17b1a", "#21c17b26"],
  "bg-warning-subtle": ["#f0cd3326", "#f0cd3326"],
  "bg-scrim": ["#00000066", "#00000066"],
  "text-primary": ["#31323f", "#f6f6f8"],
  "text-secondary": ["#484a59", "#b0b1b9"],
  "text-tertiary": ["#5f6170", "#a3a4ad"],
  "text-placeholder": ["#5f6170", "#9495a1"],
  "text-disabled": ["#a3a4ad", "#5f6170"],
  "text-faint": ["#c5c6cb", "#5f6170"],
  "text-inverse": ["#ffffff", "#0f0f14"],
  "text-link": ["#5f6170", "#bbbcc2"],
  "text-accent": ["#2c22fa", "#7497fc"],
  "text-accent-on-selected": ["#2c22fa", "#99b7fd"],
  "text-on-accent": ["#ffffff", "#ffffff"],
  "text-danger": ["#b50a24", "#f2a2a1"],
  "text-info": ["#3d5fad", "#9cbaf8"],
  "text-success": ["#197736", "#8fcc99"],
  "text-warning": ["#7e5d00", "#ecd9b2"],
  "border-default": ["#0000001a", "#ffffff12"],
  "border-subtle": ["#0000000d", "#ffffff0d"],
  "border-strong": ["#0000001a", "#ffffff1a"],
  "border-focus": ["#7497fc73", "#7497fc8c"],
  "border-dropzone": ["#9495a1", "#838592"],
  "action-primary": ["#2c22fa", "#3a55fb"],
  "action-secondary": ["#ffffff", "#1f212a"],
  "action-danger": ["#dc2b46", "#dc2b46"],
  "action-disabled": ["#f6f6f8", "#1f212a"],
  "action-overlay-hover": ["#0000001a", "#ffffff1a"],
  "action-overlay-pressed": ["#00000033", "#00000033"],
  "action-danger-overlay-hover": ["#0000001a", "#0000001a"],
  "control-bg": ["#ffffff", "#191a1f"],
  "control-bg-hover": ["#fafafa", "#1f212a"],
  "control-bg-pressed": ["#f6f6f8", "#31323f"],
  "control-border": ["#0000001a", "#ffffff12"],
  "control-border-hover": ["#0000001a", "#ffffff1a"],
  "control-track": ["#e3e4e7", "#1f212a"],
  "control-off": ["#dadade", "#31323f"],
  "tab-selected": ["#0007370d", "#31323f"],
  "status-success": ["#15cc61", "#15cc61"],
  "status-warning": ["#fdca18", "#fdca18"],
  "status-error": ["#e30e2d", "#e30e2d"],
  "status-info": ["#3f74ff", "#3f74ff"],
  "focus-solid": ["#2c22fa", "#7497fc"],
  "control-border-accessible": ["#838592", "#9495a1"],
  "chart-1": ["#2c22fa", "#5176fb"],
  "chart-2": ["#7a3113", "#df8260"],
  "chart-3": ["#4f3c7f", "#84c2f3"],
  "chart-4": ["#009394", "#ad5ea8"],
  "chart-5": ["#a27900", "#ecd9b2"],
  "code-bg": ["#f6f6f8", "#191a1f"],
  "code-text": ["#31323f", "#f6f6f8"],
  "code-comment": ["#5f6170", "#a3a4ad"],
  "code-keyword": ["#6951a5", "#beaff2"],
  "code-string": ["#197736", "#8fcc99"],
  "code-function": ["#3d5fad", "#9cbaf8"],
  "code-number": ["#9e4420", "#f0a68c"],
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
  Object.fromEntries(values.split(" ").map((v, i) => [steps[i], `#${v}`]));
const tint = [10, 20, 30, 40, 50, 60, 70, 80, 90, 95];

export const palette = {
  gray: ramp(
    Array.from({ length: 21 }, (_, i) => i * 10),
    "ffffff fafafa f6f6f8 eeeef1 e3e4e7 dadade d0d0d5 c5c6cb bbbcc2 b0b1b9 a3a4ad 9495a1 838592 727482 5f6170 484a59 31323f 1f212a 191a1f 0f0f14 000000",
  ),
  brand: ramp(
    [10, 20, 30, 40, 50, 55, 60, 70, 80, 90],
    "02001d 080251 14068a 1f0cc1 2c22fa 3a55fb 5176fb 7497fc 99b7fd c8dbfe",
  ),
  aqua: ramp(
    tint,
    "02111d 002138 003657 004f7b 0069a2 1387cc 50a6e6 84c2f3 bce0fd e1f1fe",
  ),
  blue: ramp(
    tint,
    "080f1f 111e3b 1d305e 2c4785 3d5fad 567cd3 779cec 9cbaf8 c9dbff e7efff",
  ),
  green: ramp(
    tint,
    "041307 05270e 063e18 0b5a26 197736 36964e 62b472 8fcc99 c3e5c7 e4f3e5",
  ),
  magenta: ramp(
    tint,
    "1b080f 35111f 531d33 772c4b 9b3e64 c05881 dc7c9f eda1bb faccdb fee8ee",
  ),
  orange: ramp(
    tint,
    "1c0a04 361306 55200b 7a3113 9e4420 c45f38 df8260 f0a68c fccfbf fee9e2",
  ),
  pink: ramp(
    tint,
    "180917 2e132d 4a2047 6a3167 8b4487 ad5ea8 c981c4 dda5d8 f0ceed f9e9f7",
  ),
  purple: ramp(
    tint,
    "100c1d 211838 362859 4f3c7f 6951a5 866dca a38ee4 beaff2 dcd4fc efecfe",
  ),
  red: ramp(
    tint,
    "1c0909 371113 561d20 7b2c31 a03e44 c6585d e17d7e f2a2a1 fdcdcc ffe8e8",
  ),
  teal: ramp(
    tint,
    "001313 002525 003b3c 005656 007273 009394 00b5b6 68cece b1e7e6 dcf4f4",
  ),
  yellow: ramp(
    tint,
    "160e00 2a1d00 422f00 5f4600 7e5d00 a27900 c29733 d7b672 ecd9b2 f6eedc",
  ),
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
  "page-block": [24, 48],
  "section-gap": [32, 40],
  "stack-gap": [12, 16],
  "column-gap": [32, 64],
  "panel-padding": [16, 20],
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
  xs: ["0 1px 2px #1313160a"],
  sm: ["0 1px 2px #1313160a, 0 2px 8px #1313160a"],
  md: ["0 1px 2px #0000000a, 0 6px 16px #0000000a"],
  lg: [
    "0 1px 2px #1313160a, 0 8px 24px #13131614",
    "0 1px 2px #0000004d, 0 8px 24px #00000066",
  ],
  float: [
    "0 0 0 1px #0000000f, 0 1px 2px #0000000d, 0 4px 7px #00000008, 0 8px 12px #0000000a",
    "0 1px 2px #0000001a, 0 4px 8px #0000002e, 0 8px 32px #0000001a",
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
