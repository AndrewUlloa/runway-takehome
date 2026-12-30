import type { Text } from "@repo/shared/content/text";
import { isQuickstart } from "@repo/shared/sim/console/ledger";
import { currentProject, FIRST_PROJECT } from "@repo/shared/sim/projects";
import { creditCost } from "@repo/shared/sim/request";
import type { DemoState } from "@repo/shared/sim/store";
import { isFinished, type Run, type Task } from "@repo/shared/sim/task";

/** The playground's own runs in the current project, newest first. A paid run
 * of the quickstart's request came from code. */
export const playgroundRuns = (state: DemoState): Run[] => {
  const { id } = currentProject(state);
  return state.runs
    .filter(
      ({ projectId = FIRST_PROJECT, source, draft }) =>
        projectId === id && !(source === "paid" && isQuickstart(draft)),
    )
    .sort((a, b) => b.createdAt - a.createdAt);
};

export const isImage = ({ draft }: Run) => draft.request.model === "gen4_image";

/** The result was made but not shown, so its credits came back. */
export const isWithheld = ({ failureCode }: Task) =>
  failureCode?.startsWith("SAFETY.OUTPUT") ?? false;

export const isOver = (task: Task) =>
  isFinished(task) && task.status !== "SUCCEEDED";

/** How a run is going, and what it did to the credits. */
export function outcomeOf(run: Run, task: Task, { t, credits }: Text) {
  const label = {
    PENDING: t("Queued"),
    THROTTLED: t("Queued"),
    RUNNING: t("Running"),
    SUCCEEDED: t("Finished"),
    CANCELLED: t("Cancelled"),
    FAILED: isWithheld(task)
      ? t("Not released")
      : task.credits > 0
        ? t("Blocked")
        : t("Failed"),
  }[task.status];
  return {
    label,
    credits:
      isOver(task) && task.credits === 0
        ? t("{credits} back", { credits: credits(creditCost(run.draft)) })
        : credits(task.credits),
  };
}
