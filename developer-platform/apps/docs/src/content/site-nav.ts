import { ROUTES } from "@repo/shared/content/links";

/** The tabs in the header of every docs page. */
export const SITE_NAV = [
  { id: "docs", label: "Docs", path: ROUTES.home },
  { id: "models", label: "Models", path: ROUTES.models },
  { id: "api", label: "API reference", path: "/api" },
  { id: "releases", label: "Releases", path: ROUTES.releases },
] as const;
export type SiteTab = (typeof SITE_NAV)[number]["id"];
