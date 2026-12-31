import "@repo/shared/styles/fonts.css";
import "../globals.css";
import { FIRST_PAINT_SCRIPT } from "@repo/shared/content/first-paint";
import { LANGS, LOCALES } from "@repo/shared/content/locales";
import { RETURN_SCRIPT } from "@repo/shared/content/scroll-script";
import {
  SHELL_MOVE_SCRIPT,
  SHELL_MOVE_STYLE,
} from "@repo/shared/content/shell-move-script";
import { THEME_SCRIPT } from "@repo/shared/content/theme-script";
import { translator } from "@repo/shared/content/translate";
import { FontLinks } from "@repo/shared/FontLinks";
import { ANDROID_VIEWPORT } from "@repo/shared/lib/keyboard";
import { KeyboardBehavior } from "../../src/components/KeyboardBehavior";
import { PageViews } from "../../src/components/PageViews";
import { langOf } from "../../src/lang";

/** English has no language in its address. next.config.ts sends it here. */
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const dynamicParams = false;

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const lang = await langOf(params);
  return (
    // The script in the head may change the theme before React starts.
    <html
      data-theme="dark"
      dir="ltr"
      lang={LOCALES[lang].html}
      suppressHydrationWarning
    >
      <head>
        <FontLinks />
        <style>{SHELL_MOVE_STYLE}</style>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed text of our own
          dangerouslySetInnerHTML={{
            __html: `${THEME_SCRIPT}${FIRST_PAINT_SCRIPT}${RETURN_SCRIPT}${ANDROID_VIEWPORT}${SHELL_MOVE_SCRIPT}`,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {translator(lang)("Skip to content")}
        </a>
        {children}
        <KeyboardBehavior />
        {/* Counts page views. Only Vercel serves its script. */}
        {process.env.VERCEL && <PageViews />}
      </body>
    </html>
  );
}
