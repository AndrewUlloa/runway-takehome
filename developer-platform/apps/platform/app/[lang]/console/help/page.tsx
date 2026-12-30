import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Help } from "../../../../src/components/console/help/Help";
import { langOf } from "../../../../src/lang";

export default async function HelpPage({
  params,
}: PageProps<"/[lang]/console/help">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.help, lang)} />
      <Help words={wordsFor(lang, "shared", "console", "help")} />
    </>
  );
}
