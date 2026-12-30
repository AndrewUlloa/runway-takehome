import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { SignedOutLinks } from "./console/account/SignedOutLinks";
import { PlatformShell } from "./PlatformShell";

/** The page for an address that doesn't exist. Its words match Missing.astro
 * in the docs. */
export function NotFound({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
      <a className="skip-link" href="#main">
        {t("Skip to content")}
      </a>
      <PlatformShell
        header={<SignedOutLinks lang={lang} />}
        lang={lang}
        route={ROUTES.home}
      >
        <Head
          description={t("There is no page at this address.")}
          title={t("{page} · Runway Dev concept", {
            page: t("Page not found"),
          })}
        />
        <div className="not-found">
          <h1>{t("We could not find that page")}</h1>
          <p>{t("The address may be old or mistyped.")}</p>
          <div className="not-found-links">
            <a
              className={buttonVariants({ variant: "primary", size: "lg" })}
              data-slot="button"
              href={localPath(ROUTES.home, lang)}
            >
              {t("Go to the docs home")}
            </a>
            <a
              className={buttonVariants({ size: "lg" })}
              data-slot="button"
              href={localPath(ROUTES.playground, lang)}
            >
              {t("Open the playground")}
            </a>
          </div>
        </div>
      </PlatformShell>
    </>
  );
}
