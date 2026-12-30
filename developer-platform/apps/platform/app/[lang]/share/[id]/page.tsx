import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { SharePage } from "../../../../src/components/playground/SharePage";
import { langOf } from "../../../../src/lang";

/** Links are made in the browser, so the build can't list them. */
export const dynamicParams = true;

export default async function SharedCreationPage({
  params,
}: PageProps<"/[lang]/share/[id]">) {
  const lang = await langOf(params);
  const { id } = await params;
  const t = translator(lang);
  return (
    <PlaygroundShell lang={lang} route={`/share/${id}`}>
      {/* The title is only in the owner's browser, so this one says nothing. */}
      <Head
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
