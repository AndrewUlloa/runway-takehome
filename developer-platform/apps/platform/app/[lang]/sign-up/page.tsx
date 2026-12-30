import { ROUTES } from "@repo/shared/content/links";
import { localPath } from "@repo/shared/content/locales";
import { platformPage } from "@repo/shared/content/platform-pages";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { Head } from "@repo/shared/Head";
import { cn } from "@repo/shared/lib/utils";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { SignUp } from "../../../src/components/console/SignUp";
import { PlatformShell } from "../../../src/components/PlatformShell";
import { langOf } from "../../../src/lang";

export default async function SignUpPage({
  params,
}: PageProps<"/[lang]/sign-up">) {
  const lang = await langOf(params);
  return (
    <PlatformShell
      header={
        // The logo also opens the docs. Longer words than "Docs" need its place
        // on the smallest phones.
        <a
          className={cn(
            buttonVariants(),
            "docs-link",
            lang !== "en" && "max-[359px]:hidden",
          )}
          data-slot="button"
          href={localPath(ROUTES.quickstart, lang)}
        >
          {translator(lang)("Docs")}
        </a>
      }
      lang={lang}
      route={ROUTES.signUp}
    >
      <Head page={platformPage(ROUTES.signUp, lang)} />
      <SignUp words={wordsFor(lang, "shared", "sign-up")} />
    </PlatformShell>
  );
}
