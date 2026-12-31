import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";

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
    <div className="signed-out-links">
      {/* The logo also opens the docs, so narrow phones can leave this link
          out where the words are longer. */}
      <a
        className={
          support
            ? lang === "en"
              ? "max-[359px]:hidden"
              : "max-[429px]:hidden"
            : lang === "en"
              ? undefined
              : "max-[359px]:hidden"
        }
        href={localPath(ROUTES.home, lang)}
      >
        {t("Docs")}
      </a>
      {support && (
        <a
          aria-label={t("Contact support")}
          href={localPath(ROUTES.support, lang)}
        >
          <span className="max-md:hidden">{t("Contact support")}</span>
          <span className="md:hidden">{t("Support")}</span>
        </a>
      )}
    </div>
  );
}
