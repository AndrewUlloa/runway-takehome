import { useText } from "@repo/shared/content/text";
import { organizationOf, type Person } from "@repo/shared/sim/organization";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";

/** Moves on to the person whose turn it is, because one visitor plays them all. */
export function OpenAs({ person }: { person: Pick<Person, "name" | "email"> }) {
  const { t } = useText();
  return (
    <Button
      onClick={() => {
        updateDemo((current) => ({
          ...current,
          organization: { ...organizationOf(current), viewer: person.email },
        }));
        // This button goes away.
        document.getElementById("main")?.focus();
      }}
      size="page"
      variant="secondary"
    >
      {t("Continue as {name}", { name: person.name })}
    </Button>
  );
}
