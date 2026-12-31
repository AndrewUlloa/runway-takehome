import "@repo/shared/styles/fonts.css";
import "./globals.css";
import { LOCALES, TRANSLATED } from "@repo/shared/content/locales";
import { THEME_SCRIPT } from "@repo/shared/content/theme-script";
import { AddressLanguage } from "../src/components/AddressLanguage";
import { NotFound } from "../src/components/NotFound";

const HTML_LANGS = Object.fromEntries(
  TRANSLATED.map((lang) => [lang, LOCALES[lang].html]),
);
/** Hides the English until the language of the address replaces it. After a
 * second it shows, and the page says that it is in English. See globals.css. */
const LANGUAGE_SCRIPT = `{const lang=${JSON.stringify(HTML_LANGS)}[location.pathname.split("/")[1]];if(lang){const root=document.documentElement;root.lang=lang;root.dataset.waiting="";setTimeout(()=>{if("waiting" in root.dataset)root.lang="en"},1000)}}`;

/** Any address with no page. Next.js has one file for all of them. */
export default function GlobalNotFound() {
  return (
    // The scripts in the head may change the theme and language before React
    // starts.
    <html data-theme="dark" dir="ltr" lang="en" suppressHydrationWarning>
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed text of our own
          dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + LANGUAGE_SCRIPT }}
        />
      </head>
      <body>
        <AddressLanguage
          views={{
            en: <NotFound lang="en" />,
            ja: <NotFound lang="ja" />,
            ko: <NotFound lang="ko" />,
            fr: <NotFound lang="fr" />,
            "pt-br": <NotFound lang="pt-br" />,
          }}
        />
      </body>
    </html>
  );
}
