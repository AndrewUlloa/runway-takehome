import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Gift } from "../../../../src/components/playground/Gift";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export const dynamicParams = true;

export default async function GiftPage({
  params,
}: PageProps<"/[lang]/gift/[code]">) {
  const lang = await langOf(params);
  const { code } = await params;
  const t = translator(lang);
  return (
    <PlaygroundShell lang={lang} route={`/gift/${code}`}>
      <Head
        description={t("Claim credits for the API and the playground.")}
        title={t("{page} · Runway Dev concept", { page: t("A gift for you") })}
      />
      <Gift
        code={code}
        words={wordsFor(lang, "shared", "nav", "playground", "gift")}
      />
    </PlaygroundShell>
  );
}
