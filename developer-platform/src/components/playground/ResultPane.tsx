import { CircleCheck, Download } from "lucide-react";
import { type ReactNode, type Ref, useState } from "react";
import aquarium from "../../assets/aquarium.webp";
import hay from "../../assets/hay.webp";
import moss from "../../assets/moss.webp";
import { credits } from "../../docs/format";
import { ROUTES } from "../../docs/links";
import { AQUARIUM_PROMPT, PRESETS } from "../../sim/presets";
import { creditCost, type GenerationRequest } from "../../sim/request";
import type { Run, Task } from "../../sim/task";
import { CopyButton } from "../CopyButton";
import { PolicyLink } from "../terms";
import { Button, ButtonLink } from "../ui/button";
import { seconds } from "./CodePane";

const sampleFor = ({ model, promptText }: GenerationRequest) =>
  model === "aleph2" && promptText === AQUARIUM_PROMPT
    ? { ...aquarium, alt: "A white truck carrying a glass aquarium of coral." }
    : { ...hay, alt: "A small white truck stacked high with hay bales." };

const ORIGINAL = { ...moss, alt: "The same lot, with a truck lost in vines." };

function Still({
  image,
  badge,
}: {
  image: { src: string; width: number; height: number; alt: string };
  badge?: string;
}) {
  return (
    <figure className="relative">
      <img
        alt={image.alt}
        className="aspect-video w-full rounded-xl bg-bg-secondary object-cover transition-opacity duration-(--duration-base) starting:opacity-0"
        height={image.height}
        key={image.src}
        src={image.src}
        width={image.width}
      />
      {badge && (
        <figcaption className="absolute start-2 top-2 rounded-md bg-bg-base px-2 py-1 text-secondary text-text-primary">
          {badge}
        </figcaption>
      )}
    </figure>
  );
}

function Message({
  title,
  titleRef,
  children,
  actions,
}: {
  title: string;
  titleRef: Ref<HTMLHeadingElement>;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="my-auto grid max-w-[480px] gap-2 py-8">
      <h2
        className="font-medium text-heading-5 tracking-heading outline-none"
        ref={titleRef}
        tabIndex={-1}
      >
        {title}
      </h2>
      <p className="text-text-secondary">{children}</p>
      {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

interface Props {
  request: GenerationRequest;
  run: Run | null;
  task: Task | null;
  online: boolean;
  titleRef: Ref<HTMLHeadingElement>;
  viewCode: ReactNode;
  onEdit: () => void;
  onRunAgain: () => void;
  onSuggest: (prompt: string) => void;
}

export function ResultPane(props: Props) {
  const { request, run, task, online, titleRef, viewCode } = props;
  const [side, setSide] = useState<"original" | "result">("result");

  const status = () => {
    if (!task) return "Sample result. Yours will look different.";
    if (!online && !isDone(task)) return "Reconnecting…";
    if (task.status === "SUCCEEDED") {
      return `Finished in ${seconds(task.elapsedMs)}, ${credits(task.credits)} used`;
    }
    if (task.status === "RUNNING") {
      return `Running for ${seconds(task.elapsedMs - task.queuedMs)}`;
    }
    return { PENDING: "Starting", THROTTLED: "In the queue" }[
      task.status as string
    ];
  };

  const body = () => {
    if (!run || !task) return <Still image={sampleFor(request)} />;
    const cost = creditCost(run.draft);
    const edit = run.draft.request.model === "aleph2";
    const again = (
      <Button onClick={props.onRunAgain} size="lg" variant="primary">
        Run again for {credits(cost)}
      </Button>
    );

    if (!online && !isDone(task)) {
      return (
        <Message title="You're offline" titleRef={titleRef}>
          The run keeps going on Runway. The result shows here when you
          reconnect.
        </Message>
      );
    }
    if (task.status === "THROTTLED") {
      return (
        <Message title="Waiting for a free slot" titleRef={titleRef}>
          This one starts when a slot opens up. Waiting is free, and you can
          still cancel.
        </Message>
      );
    }
    if (task.status === "CANCELLED") {
      return (
        <Message actions={again} title="Run cancelled" titleRef={titleRef}>
          Your prompt and settings are still here. The charge for this run is 0
          credits.
        </Message>
      );
    }
    if (task.status === "FAILED") {
      return task.credits > 0 ? (
        <Message
          actions={
            <Button onClick={props.onEdit} size="lg" variant="primary">
              Edit request
            </Button>
          }
          title="This request wasn't allowed"
          titleRef={titleRef}
        >
          It appears to break the{" "}
          <PolicyLink to="usage">Usage Policy</PolicyLink>. It used{" "}
          {credits(task.credits)}. Retrying the same request won't help.
        </Message>
      ) : (
        <Message
          actions={
            <>
              {again}
              <CopyButton label="Copy task ID" text={task.id}>
                Copy task ID
              </CopyButton>
            </>
          }
          title="Something went wrong on our side"
          titleRef={titleRef}
        >
          You weren't charged. The {credits(cost)} are back in your balance.
        </Message>
      );
    }
    if (task.status !== "SUCCEEDED") {
      const percent = Math.round(task.progress * 100);
      const label = edit ? "Editing your video" : "Creating your image";
      return (
        <div className="grid gap-3">
          {edit ? (
            <Still badge="Original" image={ORIGINAL} />
          ) : (
            <div className="aspect-video rounded-xl bg-bg-secondary" />
          )}
          <div
            aria-label={label}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={percent}
            className="h-1 overflow-hidden rounded-full bg-bg-elevated forced-colors:border"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-text-primary transition-[width] duration-200 ease-linear motion-reduce:transition-none forced-colors:bg-[Highlight]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="flex flex-wrap justify-between gap-x-4 text-secondary">
            <p className="tabular-nums">
              {label}, {percent}%
            </p>
            <p className="text-text-secondary">
              You can close this page. The run keeps going.
            </p>
          </div>
        </div>
      );
    }

    const image = sampleFor(run.draft.request);
    return (
      <div className="grid items-start gap-(--space-gutter) lg:grid-cols-[minmax(0,1fr)_150px]">
        <div className="grid gap-3">
          <Still image={edit && side === "original" ? ORIGINAL : image} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-secondary text-text-secondary">
              Sample result. No model ran.
            </p>
            {edit && (
              <fieldset className="flex rounded-lg bg-bg-secondary p-1 max-md:w-full">
                <legend className="visually-hidden">Show</legend>
                {(["original", "result"] as const).map((value) => (
                  <Button
                    aria-pressed={side === value}
                    className="max-md:flex-1"
                    key={value}
                    onClick={() => setSide(value)}
                  >
                    {value === "original" ? "Original" : "Result"}
                  </Button>
                ))}
              </fieldset>
            )}
          </div>
        </div>
        {edit ? (
          <Next
            action={
              <Button
                aria-label="Use the aquarium prompt"
                onClick={() => props.onSuggest(AQUARIUM_PROMPT)}
                variant="secondary"
              >
                Use prompt
              </Button>
            }
            image={aquarium}
            text="Fills in the prompt. Nothing runs yet."
            title="Carry an aquarium"
          />
        ) : (
          <Next
            action={
              <ButtonLink
                href={`${ROUTES.playground}?start=${PRESETS[1].id}`}
                variant="secondary"
              >
                Open sample
              </ButtonLink>
            }
            image={moss}
            text="Aleph 2.0 on a sample clip, 84 credits."
            title="Now edit a video"
          />
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-full flex-col gap-3 p-(--space-panel-padding)">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-text-secondary tabular-nums">
          {task?.status === "SUCCEEDED" && (
            <CircleCheck
              aria-hidden
              className="text-text-success"
              size={16}
              strokeWidth={1.5}
            />
          )}
          {status()}
        </p>
        <div className="flex gap-2">
          {task?.status === "SUCCEEDED" && (
            <ButtonLink
              className="max-md:hidden"
              download="sample-result.webp"
              href={sampleFor((run as Run).draft.request).src}
              size="lg"
            >
              <Download aria-hidden size={16} strokeWidth={1.5} />
              Download
            </ButtonLink>
          )}
          {viewCode}
        </div>
      </div>
      {body()}
    </div>
  );
}

const isDone = ({ status }: Task) =>
  status === "SUCCEEDED" || status === "FAILED" || status === "CANCELLED";

function Next({
  image,
  title,
  text,
  action,
}: {
  image: { src: string; width: number; height: number };
  title: string;
  text: string;
  action: ReactNode;
}) {
  return (
    <section className="grid gap-x-3 gap-y-2 max-lg:grid-cols-[120px_minmax(0,1fr)] max-lg:items-center max-lg:rounded-xl max-lg:bg-bg-secondary max-lg:p-2">
      <img
        alt=""
        className="aspect-video w-full rounded-lg object-cover"
        height={image.height}
        src={image.src}
        width={image.width}
      />
      <div className="grid justify-items-start gap-1">
        <h2 className="font-medium">{title}</h2>
        <p className="text-secondary text-text-secondary">{text}</p>
        <div className="mt-1">{action}</div>
      </div>
    </section>
  );
}
