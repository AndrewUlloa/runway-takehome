import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Overview } from "../../../../src/components/console/team/Overview";
import { langOf } from "../../../../src/lang";

export default async function OverviewPage({
  params,
}: PageProps<"/[lang]/console/overview">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.overview, lang)} />
      <Overview words={wordsFor(lang, "shared", "console", "team")} />
    </>
  );
}
