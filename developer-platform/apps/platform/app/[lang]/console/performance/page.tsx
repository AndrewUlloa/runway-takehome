import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Performance } from "../../../../src/components/console/performance/Performance";
import { langOf } from "../../../../src/lang";

export default async function PerformancePage({
  params,
}: PageProps<"/[lang]/console/performance">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.performance, lang)} />
      <Performance words={wordsFor(lang, "shared", "console", "performance")} />
    </>
  );
}
