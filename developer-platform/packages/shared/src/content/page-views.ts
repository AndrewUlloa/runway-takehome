/** Set to "1" in a browser whose visits shouldn't count, such as one that tests
 * the site. It has no demo prefix, so starting the demo over keeps it. */
export const UNCOUNTED_KEY = "va-disable";

/** Runs in the page before Vercel Web Analytics sends anything. */
export const PAGE_VIEWS_SCRIPT = `window.webAnalyticsBeforeSend = (event) => {
  try {
    if (localStorage.getItem("${UNCOUNTED_KEY}") === "1") return null;
  } catch {}
  return event;
};`;
