export const themeKey = "cutroom-appearance";
export const themeOptions = ["system", "light", "dark"] as const;
export type Theme = (typeof themeOptions)[number];

export function readTheme(value: string | null): Theme {
  return value === "light" || value === "dark" ? value : "system";
}

export function setDocumentTheme(theme: Theme) {
  if (theme === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
}

export const themeInitScript = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeKey)});
  if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme;
} catch {}`;
