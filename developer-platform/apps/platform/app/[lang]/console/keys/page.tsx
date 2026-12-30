import { ROUTES } from "@repo/shared/content/links";
import { localPath } from "@repo/shared/content/locales";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Keys } from "../../../../src/components/console/Keys";
import { langOf } from "../../../../src/lang";

export default async function KeysPage({
  params,
}: PageProps<"/[lang]/console/keys">) {
  const lang = await langOf(params);
  return (
    <>
      <Head path={localPath(ROUTES.keys, lang)} />
      <Keys words={wordsFor(lang, "shared", "keys")} />
    </>
  );
}
