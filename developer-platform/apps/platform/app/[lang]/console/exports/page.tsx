import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Exports } from "../../../../src/components/console/exports/Exports";
import { langOf } from "../../../../src/lang";

export default async function ExportsPage({
  params,
}: PageProps<"/[lang]/console/exports">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.exports, lang)} />
      <Exports words={wordsFor(lang, "shared", "console", "exports")} />
    </>
  );
}
