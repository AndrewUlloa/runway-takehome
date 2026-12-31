// The languages of the docs. The browser loads this file, so the translations
// themselves are in translate.ts.

export const LOCALES = {
  en: { og: "en_US", number: "en-US", html: "en", name: "English" },
  ja: { og: "ja_JP", number: "ja-JP", html: "ja", name: "日本語" },
  ko: { og: "ko_KR", number: "ko-KR", html: "ko", name: "한국어" },
  fr: { og: "fr_FR", number: "fr-FR", html: "fr", name: "Français" },
  "pt-br": {
    og: "pt_BR",
    number: "pt-BR",
    html: "pt-BR",
    name: "Português (Brasil)",
  },
} as const;
export type Lang = keyof typeof LOCALES;
export const LANGS = Object.keys(LOCALES) as Lang[];
export const TRANSLATED = LANGS.filter((lang) => lang !== "en");

export const localPath = (path: string, lang: Lang) =>
  lang === "en" ? path : `/${lang}${path === "/" ? "" : path}`;

export const fill = (text: string, values: Record<string, string> = {}) =>
  Object.entries(values).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, () => value),
    text,
  );
