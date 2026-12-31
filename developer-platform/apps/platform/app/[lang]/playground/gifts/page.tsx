import { ROUTES } from "@repo/shared/content/links";
import { sectionCard } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Gifts } from "../../../../src/components/playground/Gifts";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export default async function GiftsPage({
  params,
}: PageProps<"/[lang]/playground/gifts">) {
  const lang = await langOf(params);
  const t = translator(lang);
  const title = t("Gifts");
  return (
    <PlaygroundShell lang={lang} route={ROUTES.gifts} section="gifts">
      <Head
        card={sectionCard(ROUTES.gifts, title, lang)}
        description={t("Every gift you sent, and whether it was claimed.")}
        title={t("{page} · Runway Dev concept", {
          page: title,
        })}
      />
      <Gifts
        words={wordsFor(lang, "shared", "nav", "playground", "lists", "gifts")}
      />
    </PlaygroundShell>
  );
}
