import { ROUTES } from "@repo/shared/content/links";
import { localPath } from "@repo/shared/content/locales";
import { platformPage } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import Link from "next/link";
import { PlaygroundAccount } from "../../../src/components/console/HeaderState";
import { PlatformShell } from "../../../src/components/PlatformShell";
import { Playground } from "../../../src/components/playground/Playground";
import { PlaygroundNav } from "../../../src/components/playground/PlaygroundNav";
import { langOf } from "../../../src/lang";

export default async function PlaygroundPage({
  params,
}: PageProps<"/[lang]/playground">) {
  const lang = await langOf(params);
  const t = translator(lang);
  const nav = <PlaygroundNav words={wordsFor(lang, "nav")} />;
  return (
    <PlatformShell
      header={
        <>
          <nav aria-label={t("Site")} className="site-nav">
            <a href={ROUTES.home}>{t("Docs")}</a>
            {["Models", "API reference"].map((label) => (
              <span key={label}>{t(label)}</span>
            ))}
            <a href={ROUTES.releases}>{t("Releases")}</a>
          </nav>
          <div className="site-nav ms-auto">
            <a aria-current="page" href={localPath(ROUTES.playground, lang)}>
              {t("Playground")}
            </a>
            <Link className="max-lg:hidden" href={localPath(ROUTES.keys, lang)}>
              {t("Console")}
            </Link>
          </div>
          <div className="flex max-md:ms-auto">
            <div className="flex max-[359px]:hidden">
              <PlaygroundAccount words={wordsFor(lang)} />
            </div>
          </div>
        </>
      }
      lang={lang}
      menu={nav}
      menuAction={
        <a
          className={buttonVariants({ size: "lg" })}
          data-slot="button"
          href={localPath(ROUTES.quickstart, lang)}
        >
          {t("Read the quickstart")}
        </a>
      }
      navLabel={t("Playground")}
      rail
      route={ROUTES.playground}
      sidebar={nav}
      workspace
    >
      <Head page={platformPage(ROUTES.playground, lang)} />
      <noscript>
        <p className="p-(--space-panel-padding)">
          {t("This demo needs JavaScript, because it runs in your browser.")}
        </p>
      </noscript>
      <Playground words={wordsFor(lang, "shared", "nav", "playground")} />
    </PlatformShell>
  );
}
