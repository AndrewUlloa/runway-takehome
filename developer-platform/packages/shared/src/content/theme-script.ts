export const STORAGE_KEY = "runway-dev-concept:theme";

/** Applies the saved theme. It runs in the page head, before the first paint. A
 * page starts dark. */
export const THEME_SCRIPT = `try {
  const theme = localStorage.getItem("${STORAGE_KEY}");
  if (["light", "system"].includes(theme))
    document.documentElement.dataset.theme = theme;
} catch {}`;
