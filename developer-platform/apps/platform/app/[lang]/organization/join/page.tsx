import { ROUTES } from "@repo/shared/content/links";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { SignedOutLinks } from "../../../../src/components/console/account/SignedOutLinks";
import { Join } from "../../../../src/components/console/team/Join";
import { PlatformShell } from "../../../../src/components/PlatformShell";
import { langOf } from "../../../../src/lang";

export default async function JoinPage({
  params,
}: PageProps<"/[lang]/organization/join">) {
  const lang = await langOf(params);
  return (
    <PlatformShell
      header={<SignedOutLinks lang={lang} />}
      lang={lang}
      route={ROUTES.join}
    >
      <Head
        description="An invitation to a sample organization."
        title="Your invitation · Runway Dev concept"
      />
      <Join words={wordsFor(lang, "shared", "console", "team")} />
    </PlatformShell>
  );
}
