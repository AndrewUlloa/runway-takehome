import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Requests } from "../../../../src/components/console/requests/Requests";
import { langOf } from "../../../../src/lang";

export default async function RequestsPage({
  params,
}: PageProps<"/[lang]/console/requests">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.requests, lang)} />
      <Requests words={wordsFor(lang, "shared", "console", "requests")} />
    </>
  );
}
