import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Support } from "../../../src/components/console/help/Support";
import { SignedOutLinks } from "../../../src/components/console/account/SignedOutLinks";
import { PlatformShell } from "../../../src/components/PlatformShell";
import { langOf } from "../../../src/lang";

export default async function SupportPage({
  params,
}: PageProps<"/[lang]/support">) {
  const lang = await langOf(params);
  return (
    <PlatformShell
      header={<SignedOutLinks lang={lang} support={false} />}
      lang={lang}
      route={ROUTES.support}
    >
      <Head page={platformPage(ROUTES.support, lang)} />
      <Support words={wordsFor(lang, "shared", "help")} />
    </PlatformShell>
  );
}
