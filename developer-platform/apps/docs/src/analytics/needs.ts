// The links that a page must have. Apart from graph.ts, so that the browser
// doesn't load every page's text.

import type { PageType } from "@repo/shared/content/page";
import type { Graph, GraphPage } from "./graph";

interface Need {
  label: string;
  to: RegExp;
}
const ENDPOINT = { label: "Its endpoint", to: /^\/api\// };
const PRICE = { label: "Price", to: /pricing/ };
const PLAYGROUND = { label: "Playground", to: /^\/playground$/ };
const GUIDE = { label: "A guide", to: /^\/guides\// };

/** The links that each type of page must have. */
const NEEDS: Partial<Record<PageType, readonly Need[]>> = {
  quickstart: [
    { label: "API keys", to: /\/(api-)?keys$/ },
    { label: "Task lifecycle", to: /task-lifecycle/ },
  ],
  guide: [
    ENDPOINT,
    { label: "Models that support it", to: /^\/models\// },
    { label: "Task failures", to: /task-failures/ },
    PLAYGROUND,
  ],
  model: [ENDPOINT, PRICE, { label: "Usage rules", to: /usage-rules/ }, GUIDE],
  recipe: [{ ...ENDPOINT, label: "Its endpoints" }, PRICE, PLAYGROUND],
  reference: [
    GUIDE,
    { label: "Errors", to: /^\/errors\// },
    { label: "Changelog", to: /^\/changelog$/ },
  ],
};

/** A need counts once the site has a page that could meet it. */
export function needsOf(
  { path, type }: GraphPage,
  { pages, links }: Pick<Graph, "pages" | "links">,
) {
  const out = links.filter(({ from }) => from === path);
  return (NEEDS[type] ?? [])
    .filter(({ to }) => pages.some((page) => to.test(page.path)))
    .map(({ label, to }) => ({
      label,
      met: out.some((link) => to.test(link.to)),
    }));
}
