import { flatNav, ROUTES } from "@repo/shared/content/links";
import { LANGS, localPath } from "@repo/shared/content/locales";
import { describe, expect, it } from "vitest";
import { groupsIn } from "../api/operations";
import { referenceIn } from "../api/reference";
import { textIn } from "../api/text";
import { anchorOf } from "./anchors";
import { sections } from "./blocks";
import { CONTENT } from "./content";
import { type Crumb, crumbsTo, modelCrumbs, operationCrumbs } from "./crumbs";
import { MAKES } from "./models";
import { findPage } from "./pages";

/** Every name but the last leads to a page in the same language. */
function check(crumbs: Crumb[], page: string) {
  expect(crumbs.length, page).toBeGreaterThan(1);
  expect(crumbs.at(-1)?.href, page).toBeUndefined();
  for (const { label, href } of crumbs.slice(0, -1)) {
    const [path = ""] = (href ?? "").split(/[?#]/);
    expect(findPage(path), `${page}: ${label} leads to ${href}`).toBeDefined();
    expect(path, `${page}: ${label} leads to itself`).not.toBe(page);
  }
}

describe.each(LANGS)("the names above a title in %s", (lang) => {
  it("all lead somewhere on every page of the docs", () => {
    const anchors = sections(lang).map(({ id }) => id);
    const paths = [
      ROUTES.quickstart,
      ...CONTENT.filter(
        ({ lang: its, type }) =>
          its === lang && type !== "home" && type !== "model",
      ).map(({ path }) => path),
    ];
    for (const path of paths) {
      const crumbs = crumbsTo(path, lang, "Title");
      if (path !== ROUTES.models) check(crumbs, localPath(path, lang));
      const listed = flatNav().some((item) => item.path === path);
      if (listed) expect(anchors).toContain(crumbs[1].href?.split("#")[1]);
    }
  });

  it("lead from a model to the list of its kind", () => {
    const models = CONTENT.filter(
      ({ lang: its, type }) => its === lang && type === "model",
    );
    expect(models.length).toBeGreaterThan(0);
    for (const model of models) {
      const crumbs = modelCrumbs(model);
      check(crumbs, localPath(model.path, lang));
      expect(Object.keys(MAKES)).toContain(crumbs[1].href?.split("type=")[1]);
    }
  });

  it("lead from an operation to its group in the reference", () => {
    const groups = groupsIn(textIn(lang)).map(({ id }) => anchorOf(id));
    for (const page of referenceIn(lang)) {
      const crumbs = operationCrumbs(page, "API reference", lang);
      check(crumbs, localPath(page.path, lang));
      expect(groups).toContain(crumbs[1].href?.split("#")[1]);
    }
  });
});
