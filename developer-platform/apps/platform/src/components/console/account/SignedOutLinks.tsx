import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import { cn } from "@repo/shared/lib/utils";
import { buttonVariants } from "@repo/shared/ui/button-variants";

/** The header of a page that needs no account. */
export function SignedOutLinks({
  lang,
  support = true,
}: {
  lang: Lang;
  support?: boolean;
}) {
  const t = translator(lang);
  return (
    <>
      {/* The logo also opens the docs, so phones can leave this
          link out. */}
      <a
        className={cn(
          buttonVariants(),
          "docs-link",
          support ? "max-md:hidden" : lang !== "en" && "max-[359px]:hidden",
        )}
        data-slot="button"
        href={localPath(ROUTES.home, lang)}
      >
        {t("Docs")}
      </a>
      {support && (
        <a
          aria-label={t("Contact support")}
          className={cn(buttonVariants(), "max-md:ms-auto")}
          data-slot="button"
          href={localPath(ROUTES.support, lang)}
        >
          <span className="max-md:hidden">{t("Contact support")}</span>
          <span className="md:hidden">{t("Support")}</span>
        </a>
      )}
    </>
  );
}
