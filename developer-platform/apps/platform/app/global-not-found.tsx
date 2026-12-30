import "@repo/shared/styles/fonts.css";
import "./globals.css";
import { ROUTES } from "@repo/shared/content/links";
import { THEME_SCRIPT } from "@repo/shared/content/theme-script";
import { Head } from "@repo/shared/Head";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { SignedOutLinks } from "../src/components/console/account/SignedOutLinks";
import { PlatformShell } from "../src/components/PlatformShell";

/** Any address with no page. It matches 404.astro in the docs, and like it has
 * no translations. */
export default function GlobalNotFound() {
  return (
    // The script in the head may change the theme before React starts.
    <html data-theme="dark" dir="ltr" lang="en" suppressHydrationWarning>
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed text of our own
          dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <PlatformShell header={<SignedOutLinks lang="en" />} lang="en">
          <Head
            description="There is no page at this address."
            title="Page not found · Runway Dev concept"
          />
          <div className="not-found">
            <h1>Page not found</h1>
            <p>
              There is no page at this address. It may have moved, or the link
              may have a typo.
            </p>
            <div className="not-found-links">
              <a
                className={buttonVariants({ variant: "primary", size: "lg" })}
                data-slot="button"
                href={ROUTES.quickstart}
              >
                Go to the Quickstart
              </a>
              <a
                className={buttonVariants({ size: "lg" })}
                data-slot="button"
                href={ROUTES.playground}
              >
                Open the playground
              </a>
            </div>
          </div>
        </PlatformShell>
      </body>
    </html>
  );
}
