import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { ResetPassword } from "../../../src/components/console/account/ResetPassword";
import { SignedOutLinks } from "../../../src/components/console/account/SignedOutLinks";
import { PlatformShell } from "../../../src/components/PlatformShell";
import { langOf } from "../../../src/lang";

export default async function ResetPasswordPage({
  params,
}: PageProps<"/[lang]/reset-password">) {
  const lang = await langOf(params);
  return (
    <PlatformShell
      header={<SignedOutLinks lang={lang} />}
      lang={lang}
      route={ROUTES.resetPassword}
    >
      <Head page={platformPage(ROUTES.resetPassword, lang)} />
      <ResetPassword words={wordsFor(lang, "shared", "log-in")} />
    </PlatformShell>
  );
}
