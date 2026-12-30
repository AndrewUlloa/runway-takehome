import type { Text } from "@repo/shared/content/text";
import {
  organizationOf,
  type Person,
  type Role,
  viewerOf,
} from "@repo/shared/sim/organization";
import { type Project, projectsOf } from "@repo/shared/sim/projects";
import { isArchived } from "@repo/shared/sim/settings";
import type { DemoState } from "@repo/shared/sim/store";

export const roleName = (role: Role, { t }: Text) =>
  ({
    owner: t("Owner"),
    admin: t("Admin"),
    developer: t("Developer"),
    billing: t("Billing admin"),
    viewer: t("Viewer"),
  })[role];

/** The roles someone can be given. There is one owner, who hands it over. */
export const ROLES = ["admin", "billing", "developer", "viewer"] as const;
export type GivenRole = (typeof ROLES)[number];

/** The projects someone can use. Admins have all of them. */
export const projectsFor = (
  { projects }: Pick<Person, "projects">,
  all: readonly Project[],
) => all.filter(({ id }) => projects === null || projects.includes(id));

/** The projects someone sees on Overview. Archived ones are left out. */
export const seenProjects = (state: DemoState, everyone = false) =>
  (everyone
    ? projectsOf(state)
    : projectsFor(viewerOf(state), projectsOf(state))
  ).filter(({ id }) => !isArchived(state, id));

/** What Overview shows: a welcome to a team that just started, a comparison of
 * projects, or that there is only one. The menu leaves it out then. */
export const overviewOf = (state: DemoState) =>
  seenProjects(state).length > 1
    ? "compare"
    : !state.sample && organizationOf(state).joined.length > 0
      ? "welcome"
      : "one";

/** What a role allows, and what it doesn't. */
export const abilities = (role: Role, { t }: Text): readonly [string, string] =>
  ({
    owner: [t("Do everything"), ""] as const,
    admin: [
      t("Invite people, buy credits and create keys"),
      t("Transfer or close the organization"),
    ] as const,
    billing: [
      t("Buy credits, set caps and see invoices"),
      t("Create keys or invite people"),
    ] as const,
    developer: [
      t("Create keys, see usage and requests"),
      t("Buy credits or invite people"),
    ] as const,
    viewer: [t("See usage and requests"), t("Change anything")] as const,
  })[role];

export const roleHint = (role: Role, { t }: Text) =>
  ({
    owner: "",
    admin: t(
      "Runs everything except transferring or closing the organization. Can invite, remove and change roles.",
    ),
    billing: t(
      "Buys credits, sets caps and sees invoices. Can look at keys and usage, but not change them.",
    ),
    developer: t(
      "Creates and disables keys, and sees usage and requests. Can't buy credits or invite people.",
    ),
    viewer: t("Sees masked keys, usage and requests. Can't change anything."),
  })[role];
