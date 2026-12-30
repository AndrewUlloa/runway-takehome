import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { Members } from "../../../../src/components/console/team/Members";
import { langOf } from "../../../../src/lang";

export default async function MembersPage({
  params,
}: PageProps<"/[lang]/console/members">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.members, lang)} />
      <Members words={wordsFor(lang, "shared", "console", "team")} />
    </>
  );
}
