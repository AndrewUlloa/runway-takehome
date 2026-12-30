import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Compare } from "../../../../src/components/playground/Compare";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export default async function ComparePage({
  params,
}: PageProps<"/[lang]/playground/compare">) {
  const lang = await langOf(params);
  return (
    <PlaygroundShell lang={lang} route={ROUTES.compare} section="compare">
      <Head page={platformPage(ROUTES.compare, lang)} />
      <Compare
        words={wordsFor(
          lang,
          "shared",
          "nav",
          "playground",
          "sharing",
          "compare",
        )}
      />
    </PlaygroundShell>
  );
}
