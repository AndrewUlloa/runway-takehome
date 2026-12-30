import { CodeSamples } from "@repo/shared/CodeSamples";
import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import type { GenerationRequest } from "@repo/shared/sim/request";
import { isFinished, type Task } from "@repo/shared/sim/task";
import { ButtonLink } from "@repo/shared/ui/button";

function Timing({ task, cost }: { task: Task; cost: number }) {
  const { t, credits, seconds } = useText();
  const finished = isFinished(task);
  const rows = [
    [t("Queued"), seconds(task.queuedMs)],
    [t("Running"), seconds(task.elapsedMs - task.queuedMs)],
    finished && task.credits === 0
      ? [t("Returned"), credits(cost)]
      : [finished ? t("Charged") : t("Reserved"), credits(task.credits)],
    // Runway keeps an API result for 24 to 48 hours.
    task.status === "SUCCEEDED"
      ? [t("API result link"), t("24 to 48 hours")]
      : [t("API status"), task.status],
    ...(task.failureCode ? [[t("Failure code"), task.failureCode]] : []),
  ];
  return (
    <dl className="grid gap-2 text-secondary">
      {rows.map(([label, value]) => (
        <div className="flex justify-between gap-4" key={label}>
          <dt className="text-text-secondary">{label}</dt>
          <dd className="text-end tabular-nums wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface Props {
  request: GenerationRequest;
  task: Task | null;
  /** What the run costs when it finishes. */
  cost: number;
  /** The account has bought credits, so trial credits aren't its only ones. */
  paid: boolean;
  /** The project has a key that works. */
  hasKey: boolean;
}

/** The request as code, and what it takes to run it outside the playground. */
export function CodePane({ request, task, cost, paid, hasKey }: Props) {
  const { t, to } = useText();
  return (
    <div className="flex h-full min-h-0 flex-col max-[1439px]:[&_.code-select]:block max-[1439px]:[&_.code-tabs]:hidden xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,260px)]">
      <CodeSamples flush request={request} />
      <div className="grid content-start gap-4 border-border-default p-(--space-panel-padding) max-xl:flex-none max-xl:border-t xl:overflow-y-auto xl:border-s">
        {task && <Timing cost={cost} task={task} />}
        <div className="grid gap-1">
          <h2 className={task ? "visually-hidden" : "font-medium"}>
            {t("Run this from your own code")}
          </h2>
          <p className="text-secondary text-text-secondary">
            {hasKey
              ? paid
                ? t(
                    "Use this project's API key. API calls can't use free credits.",
                  )
                : t(
                    "Use this project's API key. API calls can't use trial credits.",
                  )
              : paid
                ? t("You need an API key. API calls can't use free credits.")
                : t("You need an API key. API calls can't use trial credits.")}
          </p>
        </div>
        <ButtonLink
          className="justify-self-start"
          href={hasKey ? to(ROUTES.keys) : `${to(ROUTES.keys)}?create`}
          size="lg"
          variant="secondary"
        >
          {hasKey ? t("See API keys") : t("Create API key")}
        </ButtonLink>
      </div>
    </div>
  );
}
