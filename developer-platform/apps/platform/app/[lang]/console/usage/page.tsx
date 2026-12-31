import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Usage } from "../../../../src/components/console/usage/Usage";
import { langOf } from "../../../../src/lang";

export default async function UsagePage({
  params,
}: PageProps<"/[lang]/console/usage">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.usage, lang)} />
      <Usage words={wordsFor(lang, "shared", "console", "usage")} />
    </>
  );
}
