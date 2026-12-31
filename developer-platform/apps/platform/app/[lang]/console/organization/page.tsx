import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { OrganizationSettings } from "../../../../src/components/console/team/OrganizationSettings";
import { langOf } from "../../../../src/lang";

export default async function OrganizationPage({
  params,
}: PageProps<"/[lang]/console/organization">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.organization, lang)} />
      <OrganizationSettings
        words={wordsFor(lang, "shared", "console", "team")}
      />
    </>
  );
}
