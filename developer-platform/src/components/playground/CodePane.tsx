import { credits } from "../../docs/format";
import { ROUTES } from "../../docs/links";
import type { GenerationRequest } from "../../sim/request";
import { isFinished, type Task } from "../../sim/task";
import { CodeSamples } from "../CodeSamples";
import { ButtonLink } from "../ui/button";

export const seconds = (ms: number) => `${Math.round(ms / 1000)} s`;

function Timing({ task }: { task: Task }) {
  const finished = isFinished(task);
  const rows = [
    ["Queued", seconds(task.queuedMs)],
    ["Running", seconds(task.elapsedMs - task.queuedMs)],
    [finished ? "Charged" : "Reserved", credits(task.credits)],
    ["API status", task.status],
    ...(task.failureCode ? [["Failure code", task.failureCode]] : []),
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
}

/** The request as code, and what it takes to run it outside the playground. */
export function CodePane({ request, task }: Props) {
  return (
    <div className="flex h-full min-h-0 flex-col max-[1439px]:[&_.code-select]:block max-[1439px]:[&_.code-tabs]:hidden xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,260px)]">
      <CodeSamples flush request={request} />
      <div className="grid content-start gap-4 border-border-default p-(--space-panel-padding) max-xl:flex-none max-xl:border-t xl:overflow-y-auto xl:border-s">
        {task && <Timing task={task} />}
        <div className="grid gap-1">
          <h2 className="font-medium">Run this from your own code</h2>
          <p className="text-secondary text-text-secondary">
            You need an API key. API calls use purchased credits, not trial
            credits.
          </p>
        </div>
        <ButtonLink
          className="justify-self-start"
          href={`${ROUTES.keys}?create`}
          size="lg"
          variant="secondary"
        >
          Create API key
        </ButtonLink>
      </div>
    </div>
  );
}
