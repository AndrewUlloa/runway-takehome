import { ROUTES } from "@repo/shared/content/links";
import { sectionCard } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { SharedList } from "../../../../src/components/playground/SharedList";
import { langOf } from "../../../../src/lang";

export default async function SharedListPage({
  params,
}: PageProps<"/[lang]/playground/shared">) {
  const lang = await langOf(params);
  const t = translator(lang);
  const title = t("Shared");
  return (
    <PlaygroundShell lang={lang} route={ROUTES.shared} section="shared">
      <Head
        card={sectionCard(ROUTES.shared, title, lang)}
        description={t("Every result you shared, and who can open it.")}
        title={t("{page} · Runway Dev concept", {
          page: title,
        })}
      />
      <SharedList
        words={wordsFor(
          lang,
          "shared",
          "nav",
          "playground",
          "sharing",
          "lists",
        )}
      />
    </PlaygroundShell>
  );
}
