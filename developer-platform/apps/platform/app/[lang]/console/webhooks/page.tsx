import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Webhooks } from "../../../../src/components/console/webhooks/Webhooks";
import { langOf } from "../../../../src/lang";

export default async function WebhooksPage({
  params,
}: PageProps<"/[lang]/console/webhooks">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.webhooks, lang)} />
      <Webhooks words={wordsFor(lang, "shared", "console", "webhooks")} />
    </>
  );
}
