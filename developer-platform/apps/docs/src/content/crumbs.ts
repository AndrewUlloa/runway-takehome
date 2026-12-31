// The names above a page's title, and where each one leads. A sidebar group has
// no page of its own, so its name leads to its list on the docs home.

import { flatNav, ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import {
  navLabel,
  sidebarLabel,
  translator,
} from "@repo/shared/content/translate";
import { HOME } from "../api/reference";
import { anchorOf } from "./anchors";
import type { ContentPage } from "./content";
import { isMakes, MAKES } from "./models";
import { resolve } from "./pages";

export interface Crumb {
  label: string;
  /** Every name has one, except the page being read. */
  href?: string;
}

/** The names above a page in the sidebar, from "Docs" down. */
export function crumbsTo(path: string, lang: Lang, title: string): Crumb[] {
  const nav = flatNav().find((item) => item.path === path);
  const [group, parent] = nav?.trail ?? [];
  const home = localPath(ROUTES.home, lang);
  const above = flatNav().find(({ label }) => label === parent);
  // The section above a page explains its short name.
  const name =
    nav && (parent ? sidebarLabel(nav, lang) : navLabel(nav.label, lang));
  return [
    { label: translator(lang)("Docs"), href: home },
    ...(group
      ? [{ label: navLabel(group, lang), href: `${home}#${anchorOf(group)}` }]
      : []),
    ...(above
      ? [
          {
            label: navLabel(above.label, lang),
            href: localPath(above.path, lang),
          },
        ]
      : []),
    { label: name ?? title },
  ];
}

/** A model is under the list of models, then what it makes. */
export function modelCrumbs({ lang, makes, title }: ContentPage): Crumb[] {
  const t = translator(lang);
  // In English until the list is translated.
  const list = resolve(ROUTES.models, lang) ?? ROUTES.models;
  return [
    { label: t("Models"), href: list },
    ...(isMakes(makes)
      ? [{ label: t(MAKES[makes]), href: `${list}?type=${makes}` }]
      : []),
    { label: title },
  ];
}

/** An operation is under its group on the reference's front page. */
export const operationCrumbs = (
  {
    group,
    groupTitle,
    title,
  }: Record<"group" | "groupTitle" | "title", string>,
  reference: string,
  lang: Lang,
): Crumb[] => {
  const home = localPath(HOME, lang);
  return [
    { label: reference, href: home },
    { label: groupTitle, href: `${home}#${anchorOf(group)}` },
    { label: title },
  ];
};
