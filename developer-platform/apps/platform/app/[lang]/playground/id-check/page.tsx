import { ROUTES } from "@repo/shared/content/links";
import { sectionCard } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { IdCheck } from "../../../../src/components/playground/IdCheck";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export default async function IdCheckPage({
  params,
}: PageProps<"/[lang]/playground/id-check">) {
  const lang = await langOf(params);
  const t = translator(lang);
  const title = t("ID check example");
  return (
    <PlaygroundShell lang={lang} route={ROUTES.idCheck} section="id-check">
      <Head
        card={sectionCard(ROUTES.idCheck, title, lang)}
        description={t("What you would see if a model had a rule about ID.")}
        title={t("{page} · Runway Dev concept", {
          page: title,
        })}
      />
      <IdCheck
        words={wordsFor(
          lang,
          "shared",
          "nav",
          "playground",
          "console",
          "id-check",
        )}
      />
    </PlaygroundShell>
  );
}
