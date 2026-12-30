import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Policy } from "../../../../src/components/console/policy/Policy";
import { langOf } from "../../../../src/lang";

export default async function PolicyPage({
  params,
}: PageProps<"/[lang]/console/policy">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.policy, lang)} />
      <Policy words={wordsFor(lang, "shared", "console", "policy")} />
    </>
  );
}
