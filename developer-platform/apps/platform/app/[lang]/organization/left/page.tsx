import { ROUTES } from "@repo/shared/content/links";
import { sectionCard } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { SignedOutLinks } from "../../../../src/components/console/account/SignedOutLinks";
import { Left } from "../../../../src/components/console/team/Left";
import { PlatformShell } from "../../../../src/components/PlatformShell";
import { langOf } from "../../../../src/lang";

export default async function LeftPage({
  params,
}: PageProps<"/[lang]/organization/left">) {
  const lang = await langOf(params);
  const t = translator(lang);
  const title = t("You left");
  return (
    <PlatformShell
      header={<SignedOutLinks lang={lang} />}
      lang={lang}
      route={ROUTES.left}
    >
      <Head
        card={sectionCard(ROUTES.left, title, lang)}
        description="What someone sees after they leave a sample organization."
        title={t("{page} · Runway Dev concept", { page: title })}
      />
      <Left words={wordsFor(lang, "shared", "console", "team")} />
    </PlatformShell>
  );
}
