// A project holds its own keys, usage and settings. Credits are shared.

import { fill } from "../content/locales";
import type { DemoState } from "./store";

/** The project that sign-up names. */
export const FIRST_PROJECT = "first";
export const MAX_PROJECT_NAME_LENGTH = 64;

export interface Project {
  id: string;
  name: string;
}

export const projectsOf = ({ account, projects }: DemoState): Project[] => [
  { id: FIRST_PROJECT, name: account?.project ?? "" },
  ...projects,
];

export const currentProject = (state: DemoState): Project => {
  const all = projectsOf(state);
  return all.find(({ id }) => id === state.projectId) ?? all[0];
};

export const keysOf = ({ keys }: DemoState, projectId: string) =>
  keys.filter((key) => (key.projectId ?? FIRST_PROJECT) === projectId);

export function projectNameError(
  name: string,
  existing: readonly Project[],
  t = fill,
): string | null {
  const trimmed = name.trim();
  if (trimmed === "") return t("Enter a project name.");
  if (trimmed.length > MAX_PROJECT_NAME_LENGTH)
    return t("Use {count} characters or fewer.", {
      count: String(MAX_PROJECT_NAME_LENGTH),
    });
  return existing.some(
    (project) => project.name.toLowerCase() === trimmed.toLowerCase(),
  )
    ? t("You already have a project with this name. Try another.")
    : null;
}
