import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { CompanyLogIn } from "../../../../src/components/console/account/CompanyLogIn";
import { SignedOutLinks } from "../../../../src/components/console/account/SignedOutLinks";
import { PlatformShell } from "../../../../src/components/PlatformShell";
import { langOf } from "../../../../src/lang";

export default async function CompanyLogInPage({
  params,
}: PageProps<"/[lang]/log-in/company">) {
  const lang = await langOf(params);
  return (
    <PlatformShell
      header={<SignedOutLinks lang={lang} />}
      lang={lang}
      route={ROUTES.companyLogIn}
    >
      <Head page={platformPage(ROUTES.companyLogIn, lang)} />
      <CompanyLogIn words={wordsFor(lang, "shared", "log-in", "company")} />
    </PlatformShell>
  );
}
