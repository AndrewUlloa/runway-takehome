import { localPath } from "@repo/shared/content/locales";
import { versionsOf } from "@repo/shared/content/page";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Gift } from "../../../../src/components/playground/Gift";
import { GIFT, GIFT_ART } from "../../../../src/components/playground/gifts";
import { PlaygroundShell } from "../../../../src/components/playground/PlaygroundShell";
import { langOf } from "../../../../src/lang";

export const dynamicParams = true;

export default async function GiftPage({
  params,
}: PageProps<"/[lang]/gift/[code]">) {
  const lang = await langOf(params);
  const { code } = await params;
  const t = translator(lang);
  const route = `/gift/${code}`;
  const title = t("A gift for you");
  return (
    <PlaygroundShell lang={lang} route={route}>
      <Head
        card={
          code === GIFT.code
            ? {
                title,
                lang,
                path: localPath(route, lang),
                versions: versionsOf(route),
                art: GIFT_ART,
              }
            : undefined
        }
        description={t("Claim credits for the API and the playground.")}
        title={t("{page} · Runway Dev concept", { page: title })}
      />
      <Gift
        code={code}
        words={wordsFor(lang, "shared", "nav", "playground", "gifts", "gift")}
      />
    </PlaygroundShell>
  );
}
