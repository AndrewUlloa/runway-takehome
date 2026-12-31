import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { RouterPages } from "../../../../src/components/console/routers/RouterPages";
import { langOf } from "../../../../src/lang";

export default async function RoutersPage({
  params,
}: PageProps<"/[lang]/console/routers">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.routers, lang)} />
      <RouterPages words={wordsFor(lang, "shared", "console", "routers")} />
    </>
  );
}
