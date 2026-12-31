import { ROUTES } from "@repo/shared/content/links";
import { platformPage } from "@repo/shared/content/platform-pages";
import { wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { ProjectSettings } from "../../../../src/components/console/settings/ProjectSettings";
import { langOf } from "../../../../src/lang";

export default async function SettingsPage({
  params,
}: PageProps<"/[lang]/console/settings">) {
  const lang = await langOf(params);
  return (
    <>
      <Head page={platformPage(ROUTES.settings, lang)} />
      <ProjectSettings
        teamWords={wordsFor(lang, "shared", "console", "team")}
        words={wordsFor(lang, "shared", "console", "settings")}
      />
    </>
  );
}
