import { ROUTES } from "@repo/shared/content/links";
import { sectionCard } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { History } from "../../../../src/components/playground/History";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export default async function HistoryPage({
  params,
}: PageProps<"/[lang]/playground/history">) {
  const lang = await langOf(params);
  const t = translator(lang);
  const title = t("History");
  return (
    <PlaygroundShell lang={lang} route={ROUTES.history} section="history">
      <Head
        card={sectionCard(ROUTES.history, title, lang)}
        description={t(
          "Every playground run in your project, with its prompt, settings and code.",
        )}
        title={t("{page} · Runway Dev concept", {
          page: title,
        })}
      />
      <History words={wordsFor(lang, "shared", "nav", "playground", "lists")} />
    </PlaygroundShell>
  );
}
