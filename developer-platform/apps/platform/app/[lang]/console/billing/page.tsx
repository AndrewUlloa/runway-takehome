import { ROUTES } from "@repo/shared/content/links";
import { localPath } from "@repo/shared/content/locales";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Billing } from "../../../../src/components/console/Billing";
import { langOf } from "../../../../src/lang";

export default async function BillingPage({
  params,
}: PageProps<"/[lang]/console/billing">) {
  const lang = await langOf(params);
  return (
    <>
      <Head path={localPath(ROUTES.credits, lang)} />
      <Billing words={wordsFor(lang, "shared", "billing")} />
    </>
  );
}
