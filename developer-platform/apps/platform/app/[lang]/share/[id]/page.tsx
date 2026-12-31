import { localPath } from "@repo/shared/content/locales";
import { versionsOf } from "@repo/shared/content/page";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { MODELS } from "@repo/shared/sim/request";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { SharePage } from "../../../../src/components/playground/SharePage";
import {
  COMPARISON_ART,
  SAMPLE_COMPARISON,
  SAMPLE_SHARE,
} from "../../../../src/components/playground/shares";
import { langOf } from "../../../../src/lang";

/** Links are made in the browser, so the build can't list them. */
export const dynamicParams = true;

export default async function SharedCreationPage({
  params,
}: PageProps<"/[lang]/share/[id]">) {
  const lang = await langOf(params);
  const { id } = await params;
  const t = translator(lang);
  const route = `/share/${id}`;
  const compared = id === SAMPLE_COMPARISON.id;
  const alt = `${SAMPLE_SHARE.title}. ${t("Made with AI")}. ${MODELS[SAMPLE_SHARE.request.model].name}. Runway Dev`;
  return (
    <PlaygroundShell lang={lang} route={route}>
      {/* A visitor's title is only in their browser, so the tab doesn't name it. */}
      <Head
        card={
          compared || id === SAMPLE_SHARE.id
            ? {
                title: compared ? SAMPLE_COMPARISON.title : SAMPLE_SHARE.title,
                lang,
                path: localPath(route, lang),
                versions: versionsOf(route),
                art: compared
                  ? COMPARISON_ART
                  : { file: "share", alt: { en: alt, [lang]: alt } },
              }
            : undefined
        }
        description={t("A result someone made in the playground.")}
        title={t("{page} · Runway Dev concept", {
          page: t("Shared creation"),
        })}
      />
      <SharePage
        id={id}
        words={wordsFor(lang, "shared", "nav", "playground", "sharing")}
      />
    </PlaygroundShell>
  );
}
