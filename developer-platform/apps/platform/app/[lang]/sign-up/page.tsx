import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { SignedOutLinks } from "../../../src/components/console/account/SignedOutLinks";
import { SignUp } from "../../../src/components/console/SignUp";
import { PlatformShell } from "../../../src/components/PlatformShell";
import { langOf } from "../../../src/lang";

export default async function SignUpPage({
  params,
}: PageProps<"/[lang]/sign-up">) {
  const lang = await langOf(params);
  return (
    <PlatformShell
      header={<SignedOutLinks lang={lang} />}
      lang={lang}
      route={ROUTES.signUp}
    >
      <Head page={platformPage(ROUTES.signUp, lang)} />
      <SignUp words={wordsFor(lang, "shared", "sign-up")} />
    </PlatformShell>
  );
}
