import { ROUTES } from "@repo/shared/content/links";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Import } from "../../../../src/components/playground/Import";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export default async function ImportPage({
  params,
}: PageProps<"/[lang]/playground/import">) {
  const lang = await langOf(params);
  const t = translator(lang);
  return (
    <PlaygroundShell lang={lang} route={ROUTES.import} section="import">
      <Head
        description={t("Copy a creation from the Runway app into a project.")}
        title={t("{page} · Runway Dev concept", {
          page: t("Bring in from Runway"),
        })}
      />
      <Import words={wordsFor(lang, "shared", "nav", "playground", "import")} />
    </PlaygroundShell>
  );
}
