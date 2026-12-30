import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Enterprise } from "../../../../src/components/console/enterprise/Enterprise";
import { langOf } from "../../../../src/lang";

export default async function EnterprisePage({
  params,
}: PageProps<"/[lang]/console/enterprise">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.enterprise, lang)} />
      <Enterprise
        words={wordsFor(lang, "shared", "console", "contract", "enterprise")}
      />
    </>
  );
}
