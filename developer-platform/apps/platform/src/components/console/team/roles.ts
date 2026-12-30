import type { Text } from "@repo/shared/content/text";
import type { Person, Role } from "@repo/shared/sim/organization";
import type { Project } from "@repo/shared/sim/projects";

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
