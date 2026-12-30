import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Playground } from "../../../src/components/playground/Playground";
import { PlaygroundShell } from "../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../src/lang";

export default async function PlaygroundPage({
  params,
}: PageProps<"/[lang]/playground">) {
  const lang = await langOf(params);
  return (
    <PlaygroundShell lang={lang} route={ROUTES.playground}>
      <Head page={platformPage(ROUTES.playground, lang)} />
      <Playground
        words={wordsFor(lang, "shared", "nav", "playground", "sharing")}
      />
    </PlaygroundShell>
  );
}
