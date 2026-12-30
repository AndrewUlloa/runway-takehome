import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import {
  type Ability,
  may,
  viewerOf,
  whoMay,
} from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import type { ReactNode } from "react";

/** Under a page's title, for someone whose role can look but not change. It
 * says who can help. */
export function RoleNote({
  state,
  ability,
  children,
}: {
  state: DemoState;
  ability: Ability;
  /** What to say instead of the usual sentence. */
  children?: (people: string) => ReactNode;
}) {
  const { t, to, list } = useText();
  if (may(viewerOf(state), ability)) return null;
  const people = list(whoMay(state, ability).map(({ name }) => name));
  return (
    <p className="text-secondary">
      {children?.(people) ??
        t("You can see this page, but not change it. {people} can.", {
          people,
        })}{" "}
      <a href={`${to(ROUTES.approvals)}?ask=role`}>
        {t("Ask for another role")}
      </a>
    </p>
  );
}
