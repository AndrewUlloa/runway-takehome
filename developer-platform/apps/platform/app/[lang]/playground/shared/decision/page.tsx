import { ROUTES } from "@repo/shared/content/links";
import { sectionCard } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Decision } from "../../../../../src/components/playground/Decision";
import { PlaygroundShell } from "../../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../../src/lang";

export default async function DecisionPage({
  params,
}: PageProps<"/[lang]/playground/shared/decision">) {
  const lang = await langOf(params);
  const t = translator(lang);
  const title = t("Decision about a page");
  return (
    <PlaygroundShell lang={lang} route={ROUTES.decision} section="shared">
      <Head
        card={sectionCard(ROUTES.decision, title, lang)}
        description={t(
          "What we decided about a shared page, and how to answer.",
        )}
        title={t("{page} · Runway Dev concept", {
          page: title,
        })}
      />
      <Decision
        words={wordsFor(
          lang,
          "shared",
          "nav",
          "playground",
          "sharing",
          "lists",
          "console",
          "decision",
        )}
      />
    </PlaygroundShell>
  );
}
