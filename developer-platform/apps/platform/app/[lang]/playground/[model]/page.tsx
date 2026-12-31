import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { PRESETS } from "@repo/shared/sim/presets";
import { MODELS } from "@repo/shared/sim/request";
import { notFound } from "next/navigation";
import { Playground } from "../../../../src/components/playground/Playground";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export const generateStaticParams = () =>
  PRESETS.map(({ draft }) => ({ model: draft.request.model }));

/** The playground with one model chosen, for links from that model's docs. */
export default async function ModelPage({
  params,
}: PageProps<"/[lang]/playground/[model]">) {
  const lang = await langOf(params);
  const { model } = await params;
  const preset =
    PRESETS.find(({ draft }) => draft.request.model === model) ?? notFound();
  const { name } = MODELS[preset.draft.request.model];
  return (
    <PlaygroundShell lang={lang} route={`${ROUTES.playground}/${model}`}>
      <Head
        page={platformPage(ROUTES.playground, lang)}
        title={translator(lang)("{page} · Runway Dev concept", { page: name })}
      />
      <Playground
        start={preset.id}
        words={wordsFor(
          lang,
          "shared",
          "nav",
          "sharing",
          "gifts",
          "playground",
        )}
      />
    </PlaygroundShell>
  );
}
