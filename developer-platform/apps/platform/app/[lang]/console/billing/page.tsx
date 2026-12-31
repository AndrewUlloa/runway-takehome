import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Billing } from "../../../../src/components/console/billing/Billing";
import { langOf } from "../../../../src/lang";

export default async function BillingPage({
  params,
}: PageProps<"/[lang]/console/billing">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.credits, lang)} />
      <Billing words={wordsFor(lang, "shared", "console", "billing")} />
    </>
  );
}
