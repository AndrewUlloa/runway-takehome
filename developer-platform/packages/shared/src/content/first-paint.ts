// What the frame and the placeholders need before the first paint. The account
// lives in the browser, so the HTML can't have it, and the app that reads it
// comes seconds later on a slow connection. A small copy of what the last page
// showed lets a script in the head reserve the right room at once. It holds the
// header's words and the sizes of blocks, never a key.

/** Which parts of the frame show, and the words in it. */
export const FRAME_KEY = "runway-dev-concept:frame";
/** Where each page's text, buttons and charts were. */
export const OUTLINES_KEY = "runway-dev-concept:outlines";

/** The attributes on `html` that styles read. */
export const FLAGS = ["has-account", "has-team", "has-projects"] as const;
export type Flag = (typeof FLAGS)[number];
/** The words that show through `data-first`, as in `data-first="credits"`. */
export type FirstWord = "organization" | "project" | "credits" | "trial";

export interface Frame {
  flags: Flag[];
  /** Amounts are written differently in each language. */
  lang: string;
  words: Record<FirstWord, string>;
}

/** From the top left of the page inside the frame, in px. The last one is 1 for
 * a line of text and 0 for a block. */
export type Box = [x: number, y: number, width: number, height: number, 0 | 1];

export interface Outline {
  /** The window's width. In another one the page looks different. */
  width: number;
  height: number;
  boxes: Box[];
}

/** Sets the flags and words, and defines the element that draws an outline. It
 * draws while the browser reads the HTML, so the first paint has it. The shapes
 * are in a shadow root, where React doesn't look for them. */
export const FIRST_PAINT_SCRIPT = `{
  const read = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? {};
    } catch {
      return {};
    }
  };
  const root = document.documentElement;
  const { flags = [], words = {}, lang } = read("${FRAME_KEY}");
  for (const flag of flags) root.setAttribute("data-" + flag, "");
  if (lang === root.lang)
    for (const word in words)
      root.style.setProperty("--first-" + word, JSON.stringify(words[word]));
  customElements.define("page-outline", class extends HTMLElement {
    connectedCallback() {
      const kept = read("${OUTLINES_KEY}")[location.pathname + location.search];
      if (!kept || kept.width !== innerWidth || this.shadowRoot) return;
      let from = 0;
      if (this.closest("main")?.querySelector("h1")) {
        const main = this.closest("main");
        from = this.parentElement.getBoundingClientRect().top -
          main.getBoundingClientRect().top + main.scrollTop - 1;
      }
      const boxes = kept.boxes.filter(([, y]) => y >= from);
      if (!boxes.length) return;
      const style = document.createElement("style");
      style.textContent = ":host{position:absolute;inset:0 0 auto;height:" +
        kept.height + "px}i{position:absolute;border-radius:8px;" +
        "background:var(--color-bg-tertiary)}.text{border-radius:99px}";
      this.attachShadow({ mode: "open" }).append(style, ...boxes.map(
        ([x, y, width, height, text]) => {
          const box = document.createElement("i");
          // A bar in the middle of its line.
          const inset = text ? height * 0.22 : 0;
          box.className = text ? "text" : "";
          box.style.cssText = "left:" + x + "px;top:" + (y + inset) +
            "px;width:" + width + "px;height:" + (height - 2 * inset) + "px";
          return box;
        },
      ));
      this.setAttribute("drawn", "");
    }
  });
}`;
