import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { KeyPages } from "../../../../src/components/console/keys/KeyPages";
import { langOf } from "../../../../src/lang";

export default async function KeysPage({
  params,
}: PageProps<"/[lang]/console/keys">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.keys, lang)} />
      <KeyPages
        detailWords={wordsFor(lang, "shared", "console", "keys", "key")}
        teamWords={wordsFor(lang, "shared", "console", "team")}
        words={wordsFor(lang, "shared", "console", "key", "keys")}
      />
    </>
  );
}
