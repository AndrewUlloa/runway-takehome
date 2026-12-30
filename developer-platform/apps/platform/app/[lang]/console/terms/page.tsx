import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { ChangedTerms } from "../../../../src/components/console/terms/ChangedTerms";
import { langOf } from "../../../../src/lang";

export default async function TermsPage({
  params,
}: PageProps<"/[lang]/console/terms">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.terms, lang)} />
      <ChangedTerms words={wordsFor(lang, "shared", "console", "terms")} />
    </>
  );
}
