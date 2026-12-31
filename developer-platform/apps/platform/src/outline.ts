import {
  type Box,
  FRAME_KEY,
  OUTLINES_KEY,
  type Outline,
} from "@repo/shared/content/first-paint";

/** Pages and boxes to keep. More would slow down reading them. */
const PAGES = 30;
const BOXES = 300;
/** How far above and below the window to look, in windows. */
const AROUND = 0.5;

/** Drawn as one block, whatever is inside. */
const BLOCKS =
  "button, input, textarea, select, img, video, canvas, svg, [data-slot=button], [role=combobox], [role=img], .notice";

const seen = (element: Element) =>
  !element.classList.contains("visually-hidden") &&
  element.checkVisibility({ visibilityProperty: true });

/** Where the page's text, buttons and pictures are, line by line. */
function measure(main: HTMLElement): Outline {
  const origin = main.getBoundingClientRect();
  const room = main.clientHeight * AROUND;
  const boxes: Box[] = [];
  const add = (rect: DOMRect, text: 0 | 1) => {
    // Nobody sees the far ends of a long page while it loads.
    const near =
      rect.bottom > origin.top - room && rect.top < innerHeight + room;
    const y = rect.top - origin.top + main.scrollTop;
    if (rect.width < 2 || rect.height < 2 || !(near || y < innerHeight)) return;
    boxes.push([
      Math.round(rect.left - origin.left),
      Math.round(y),
      Math.round(rect.width),
      Math.round(rect.height),
      text,
    ]);
  };
  const lines = document.createRange();
  const walk = (parent: Element) => {
    for (const node of parent.childNodes) {
      if (node instanceof Text && node.data.trim()) {
        lines.selectNodeContents(node);
        for (const rect of lines.getClientRects()) add(rect, 1);
      } else if (node instanceof Element && seen(node)) {
        if (node.matches(BLOCKS)) add(node.getBoundingClientRect(), 0);
        else walk(node);
      }
    }
  };
  walk(main);
  return {
    width: innerWidth,
    height: main.scrollHeight,
    boxes: boxes.slice(0, BOXES),
  };
}

/** Keeps the size of everything on this page, for its placeholder on the next
 * visit. */
export function keepOutline() {
  const main = document.getElementById("main");
  // A page that never finished has nothing to keep.
  if (!main || main.querySelector(".skeleton")) return;
  const page = location.pathname + location.search;
  try {
    // Logging out and starting over clear this, and then leave the page.
    if (!localStorage.getItem(FRAME_KEY)) return;
    const all: Record<string, Outline> = JSON.parse(
      localStorage.getItem(OUTLINES_KEY) ?? "{}",
    );
    const others = Object.entries(all).filter(([path]) => path !== page);
    localStorage.setItem(
      OUTLINES_KEY,
      JSON.stringify(
        Object.fromEntries([...others.slice(1 - PAGES), [page, measure(main)]]),
      ),
    );
  } catch {
    // The next visit has the plain placeholder.
  }
}
