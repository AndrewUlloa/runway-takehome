export const VIEWS = {
  overview: {
    path: "/docs-analytics",
    label: "Overview",
    short: "Overview",
    title: "Docs analytics",
    summary: "See which pages work and which need attention.",
  },
  links: {
    path: "/docs-analytics/links",
    label: "Links between pages",
    short: "Links",
    title: "Links between pages",
    summary:
      "Find pages that nothing points to, and pages that miss a link they need.",
  },
  searches: {
    path: "/docs-analytics/searches",
    label: "Searches",
    short: "Searches",
    title: "Searches",
    summary: "What people look for, and what they do not find.",
  },
} as const;
export type View = keyof typeof VIEWS;

/** The view of one page. */
export const pageView = (path: string) =>
  `${VIEWS.overview.path}?page=${encodeURI(path)}`;
