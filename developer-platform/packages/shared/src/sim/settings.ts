// What a project can change about itself: its monthly cap, its environments and
// whether it is archived.

import { fill } from "../content/locales";
import { ENVIRONMENT_NAMES, ENVIRONMENTS } from "./keys";
import type { DemoState } from "./store";

export const MAX_ENVIRONMENT_NAME_LENGTH = 30;
/** Keys here can't lose their environment, so it stays as it is. */
export const FIXED_ENVIRONMENT = "production";

export interface Cap {
  /** When it was saved. Requests before then were under the cap before it. */
  at: number;
  /** Null for no cap. */
  credits: number | null;
}

interface SavedEnvironment {
  id: string;
  name: string;
  /** Kept for the disabled keys and past requests that still name it. */
  removed?: boolean;
}

export interface ProjectSettings {
  /** Every cap the project has had, oldest first. */
  caps: Cap[];
  /** Added or renamed ones. The rest are the three every project starts with. */
  environments: SavedEnvironment[];
  archivedAt: number | null;
}

const DEFAULTS: ProjectSettings = {
  caps: [],
  environments: [],
  archivedAt: null,
};

export const settingsOf = (
  { settings }: DemoState,
  projectId: string,
): ProjectSettings => settings[projectId] ?? DEFAULTS;

export const changeSettings = (
  state: DemoState,
  projectId: string,
  change: Partial<ProjectSettings>,
): DemoState => ({
  ...state,
  settings: {
    ...state.settings,
    [projectId]: { ...settingsOf(state, projectId), ...change },
  },
});

export const isArchived = (state: DemoState, projectId: string) =>
  settingsOf(state, projectId).archivedAt !== null;

export interface EnvironmentOption {
  id: string;
  name: string;
}

const everyEnvironment = (
  state: DemoState,
  projectId: string,
  t: typeof fill,
) => {
  const saved = settingsOf(state, projectId).environments;
  const own = new Map(saved.map((one) => [one.id, one]));
  const standard: readonly string[] = ENVIRONMENTS;
  return [
    ...standard.map(
      (id): SavedEnvironment =>
        own.get(id) ?? { id, name: t(ENVIRONMENT_NAMES[id]) },
    ),
    ...saved.filter(({ id }) => !standard.includes(id)),
  ];
};

/** The environments a new key can go in. Names that a person typed are never
 * translated. */
export const environmentsOf = (
  state: DemoState,
  projectId: string,
  t = fill,
): EnvironmentOption[] =>
  everyEnvironment(state, projectId, t)
    .filter(({ removed }) => !removed)
    .map(({ id, name }) => ({ id, name }));

/** Also finds the name of one that was removed. */
export const environmentName = (
  state: DemoState,
  projectId: string,
  id: string,
  t = fill,
) =>
  everyEnvironment(state, projectId, t).find((one) => one.id === id)?.name ??
  id;

/** Adds one, or saves a change to one. */
export const saveEnvironment = (
  state: DemoState,
  projectId: string,
  next: SavedEnvironment,
): DemoState => {
  const { environments } = settingsOf(state, projectId);
  return changeSettings(state, projectId, {
    environments: environments.some(({ id }) => id === next.id)
      ? environments.map((one) => (one.id === next.id ? next : one))
      : [...environments, next],
  });
};

export function environmentNameError(
  name: string,
  others: readonly EnvironmentOption[],
  t = fill,
): string | null {
  const trimmed = name.trim();
  if (trimmed === "") return t("Enter a name.");
  if (trimmed.length > MAX_ENVIRONMENT_NAME_LENGTH)
    return t("Use {count} characters or fewer.", {
      count: String(MAX_ENVIRONMENT_NAME_LENGTH),
    });
  return others.some((one) => one.name.toLowerCase() === trimmed.toLowerCase())
    ? t("This project already has an environment with this name.")
    : null;
}
