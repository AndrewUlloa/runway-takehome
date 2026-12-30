import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { LogIn } from "../../../src/components/console/account/LogIn";
import { SignedOutLinks } from "../../../src/components/console/account/SignedOutLinks";
import { PlatformShell } from "../../../src/components/PlatformShell";
import { langOf } from "../../../src/lang";

export default async function LogInPage({
  params,
}: PageProps<"/[lang]/log-in">) {
  const lang = await langOf(params);
  return (
    <PlatformShell
      header={<SignedOutLinks lang={lang} />}
      lang={lang}
      route={ROUTES.logIn}
    >
      <Head page={platformPage(ROUTES.logIn, lang)} />
      <LogIn words={wordsFor(lang, "shared", "log-in")} />
    </PlatformShell>
  );
}
