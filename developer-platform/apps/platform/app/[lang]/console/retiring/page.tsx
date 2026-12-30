import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Retiring } from "../../../../src/components/console/retiring/Retiring";
import { langOf } from "../../../../src/lang";

export default async function RetiringPage({
  params,
}: PageProps<"/[lang]/console/retiring">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.retiring, lang)} />
      <Retiring words={wordsFor(lang, "shared", "console", "retiring")} />
    </>
  );
}
