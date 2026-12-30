import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { EmailSettings } from "../../../../src/components/console/emails/EmailSettings";
import { langOf } from "../../../../src/lang";

export default async function EmailsPage({
  params,
}: PageProps<"/[lang]/console/emails">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.emails, lang)} />
      <EmailSettings words={wordsFor(lang, "shared", "console", "emails")} />
    </>
  );
}
