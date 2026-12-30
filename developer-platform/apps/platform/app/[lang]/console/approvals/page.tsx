import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Approvals } from "../../../../src/components/console/team/Approvals";
import { langOf } from "../../../../src/lang";

export default async function ApprovalsPage({
  params,
}: PageProps<"/[lang]/console/approvals">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.approvals, lang)} />
      <Approvals
        words={wordsFor(lang, "shared", "console", "billing", "team")}
      />
    </>
  );
}
