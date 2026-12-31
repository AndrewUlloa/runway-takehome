import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Home } from "../../../src/components/console/home/Home";
import { TermsNotice } from "../../../src/components/console/terms/TermsNotice";
import { langOf } from "../../../src/lang";

export default async function HomePage({
  params,
}: PageProps<"/[lang]/console">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.console, lang)} />
      <TermsNotice words={wordsFor(lang, "shared", "console", "terms")} />
      <Home words={wordsFor(lang, "shared", "console", "home")} />
    </>
  );
}
