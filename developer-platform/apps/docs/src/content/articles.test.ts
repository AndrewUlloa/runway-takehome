import { flatNav } from "@repo/shared/content/links";
import { describe, expect, it } from "vitest";
import SAMPLES from "../samples/samples.json";
import { linksIn, samplesIn } from "./blocks";
import { CONTENT, findContent } from "./content";
import { resolve } from "./pages";

/** Sections that are still being written. A link to one shows as plain text until
 * its page exists. */
const PENDING = /^\/(api|changelog|releases)(\/|$|#)/;
const planned = new Set(flatNav().map(({ path }) => path));

const english = CONTENT.filter(({ lang }) => lang === "en");
const linksOf = (page: (typeof CONTENT)[number]) => [
  ...linksIn(page),
  ...page.related.map(({ path }) => path),
];

describe("the pages written in Markdown", () => {
  it("link only to pages that exist or are in the sidebar", () => {
    for (const page of english)
      for (const link of linksOf(page)) {
        const [path] = link.split("#");
        const known =
          resolve(link, "en") !== undefined ||
          planned.has(path) ||
          PENDING.test(link);
        expect(known, `${page.path} links to ${link}`).toBe(true);
      }
  });

  it("link only to headings that exist", () => {
    for (const page of english)
      for (const link of linksOf(page)) {
        const [path, id] = link.split("#");
        const target = findContent(path);
        if (id && target)
          expect(target.anchors, `${page.path} links to ${link}`).toContain(id);
      }
  });

  it("show every sample made from a page of Runway's docs", () => {
    const shown = new Set(english.flatMap(samplesIn));
    const left = Object.entries(
      SAMPLES as Record<string, { source?: string }>,
    ).filter(([id, { source }]) => source && !shown.has(id));
    expect(left.map(([id]) => id)).toEqual([]);
  });

  it("say the same as the English in every language", () => {
    for (const page of CONTENT.filter(({ lang }) => lang !== "en")) {
      const original = findContent(page.path);
      const name = `${page.lang} ${page.path}`;
      expect(page.anchors, name).toEqual(original?.anchors);
      expect(samplesIn(page), name).toEqual(original && samplesIn(original));
      expect(linksOf(page).sort(), name).toEqual(
        original && linksOf(original).sort(),
      );
    }
  });
});
