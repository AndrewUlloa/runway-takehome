import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Limits } from "../../../../src/components/console/limits/Limits";
import { langOf } from "../../../../src/lang";

export default async function LimitsPage({
  params,
}: PageProps<"/[lang]/console/limits">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.limits, lang)} />
      <Limits words={wordsFor(lang, "shared", "console", "limits")} />
    </>
  );
}
