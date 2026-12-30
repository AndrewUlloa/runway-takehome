import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { ApiStatus } from "../../../../src/components/console/status/ApiStatus";
import { langOf } from "../../../../src/lang";

export default async function ApiStatusPage({
  params,
}: PageProps<"/[lang]/console/status">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.status, lang)} />
      <ApiStatus words={wordsFor(lang, "shared", "console", "status")} />
    </>
  );
}
