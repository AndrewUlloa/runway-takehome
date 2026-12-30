import aquarium from "@repo/shared/assets/aquarium.webp";
import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { AQUARIUM_PROMPT, PRESETS } from "@repo/shared/sim/presets";
import { creditCost, type GenerationRequest } from "@repo/shared/sim/request";
import type { Run, Task } from "@repo/shared/sim/task";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { CircleAlert, CircleCheck, Download, LoaderCircle } from "lucide-react";
import { type ReactNode, type Ref, useState } from "react";
import hay from "../../assets/hay.webp";
import moss from "../../assets/moss.webp";
import { LINKS } from "../terms";

const sampleFor = ({ model, promptText }: GenerationRequest) =>
  model === "aleph2" && promptText === AQUARIUM_PROMPT
    ? { ...aquarium, alt: "A white truck carrying a glass aquarium of coral." }
    : { ...hay, alt: "A small white truck stacked high with hay bales." };

const ORIGINAL = { ...moss, alt: "The same lot, with a truck lost in vines." };

/** The sample file stands in for the result. No model runs. */
export function DownloadLink({
  request,
  className,
}: {
  request: GenerationRequest;
  className?: string;
}) {
  const { t } = useText();
  return (
    <ButtonLink
      className={className}
      download="sample-result.webp"
      href={sampleFor(request).src}
      size="lg"
      variant="secondary"
    >
      <Download aria-hidden size={16} strokeWidth={1.5} />
      {t("Download")}
    </ButtonLink>
  );
}

const isPortrait = (request: GenerationRequest) =>
  "ratio" in request && request.ratio === "720:1280";

/** Tall images keep to the height a wide one would have. */
const frame = (portrait?: boolean) =>
  portrait ? "mx-auto aspect-9/16 w-full max-w-[280px]" : "aspect-video w-full";

function Still({
  image,
  badge,
  portrait,
}: {
  portrait?: boolean;
  image: { src: string; width: number; height: number; alt: string };
  badge?: string;
}) {
  const { t } = useText();
  return (
    <figure className="relative">
      <img
        alt={t(image.alt)}
        className={cn(
          frame(portrait),
          "rounded-xl bg-bg-secondary object-cover object-[62%_50%] transition-opacity duration-(--duration-base) starting:opacity-0",
        )}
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

/** Run stays the one primary button where both are on screen. Phones hide it. */
const BESIDE_RUN =
  "md:border-control-border-accessible md:bg-action-secondary md:text-text-primary";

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
  /** Null when the credits left don't cover another run. */
  again: { cost: number; onClick: () => void } | null;
  onSuggest: (prompt: string) => void;
}

export function ResultPane(props: Props) {
  const text = useText();
  const { lang, t, to, credits, trialCredits, seconds } = text;
  const { request, run, task, online, titleRef, viewCode } = props;
  const [side, setSide] = useState<"original" | "result">("result");

  const status = () => {
    if (!task) return t("Sample result. Yours will look different.");
    if (!online && !isDone(task)) return t("Reconnecting…");
    if (task.status === "SUCCEEDED") {
      return t("Finished in {time}", { time: seconds(task.elapsedMs) });
    }
    if (task.status === "RUNNING") {
      return t("Running for {time}", {
        time: seconds(task.elapsedMs - task.queuedMs),
      });
    }
    if (task.status === "FAILED") {
      return t("Stopped after {time}", { time: seconds(task.elapsedMs) });
    }
    if (task.status === "CANCELLED") return t("Cancelled");
    return task.status === "THROTTLED" ? t("In the queue") : t("Starting");
  };

  const body = () => {
    if (!run || !task) {
      return (
        <Still image={sampleFor(request)} portrait={isPortrait(request)} />
      );
    }
    const portrait = isPortrait(run.draft.request);
    const edit = run.draft.request.model === "aleph2";
    const again = props.again ? (
      <Button
        className={BESIDE_RUN}
        onClick={props.again.onClick}
        size="lg"
        variant="primary"
      >
        {t("Run again for {credits}", {
          credits: credits(props.again.cost),
        })}
      </Button>
    ) : (
      <ButtonLink
        className={BESIDE_RUN}
        href={`${to(ROUTES.credits)}?add`}
        size="lg"
        variant="primary"
      >
        {t("Add credits")}
      </ButtonLink>
    );

    if (!online && !isDone(task)) {
      return (
        <Message title={t("You're offline")} titleRef={titleRef}>
          {t(
            "The run keeps going on Runway. The result shows here when you reconnect.",
          )}
        </Message>
      );
    }
    if (task.status === "THROTTLED") {
      return (
        <Message title={t("Waiting for a free slot")} titleRef={titleRef}>
          {t(
            "This one starts when a slot opens up. Waiting is free, and you can still cancel.",
          )}
        </Message>
      );
    }
    if (task.status === "CANCELLED") {
      return (
        <Message actions={again} title={t("Run cancelled")} titleRef={titleRef}>
          {t(
            "Your prompt and settings are still here. The charge for this run is 0 credits.",
          )}
        </Message>
      );
    }
    if (task.status === "FAILED") {
      return task.credits > 0 ? (
        <Message
          actions={
            <>
              <Button
                className={BESIDE_RUN}
                onClick={props.onEdit}
                size="lg"
                variant="primary"
              >
                {t("Edit request")}
              </Button>
              <ButtonLink
                href={LINKS.usage}
                rel="noreferrer"
                size="lg"
                target="_blank"
                variant="secondary"
              >
                {t("Read the policy")}
                <span className="visually-hidden">
                  {" "}
                  {t("(opens in a new tab)")}
                </span>
              </ButtonLink>
            </>
          }
          title={t("This request wasn't allowed")}
          titleRef={titleRef}
        >
          {t(
            "It appears to break the Usage Policy. It used {credits}. Retrying the same request won't help.",
            { credits: credits(task.credits) },
          )}
        </Message>
      ) : (
        <Message
          actions={
            <>
              {again}
              <CopyButton label={t("Copy task ID")} text={task.id}>
                {t("Copy task ID")}
              </CopyButton>
            </>
          }
          title={t("We couldn't finish this result")}
          titleRef={titleRef}
        >
          {t("Your {credits} are back.", {
            credits: (run.source === "trial" ? trialCredits : credits)(
              creditCost(run.draft),
            ),
          })}
        </Message>
      );
    }
    if (task.status !== "SUCCEEDED") {
      const percent = Math.round(task.progress * 100);
      const label = edit ? t("Editing your video") : t("Creating your image");
      return (
        <div className="grid gap-3">
          {edit ? (
            <Still badge={t("Original")} image={ORIGINAL} />
          ) : (
            <div
              className={cn(frame(portrait), "rounded-xl bg-bg-secondary")}
            />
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
              {label}
              {lang === "ja" ? "、" : ", "}
              {text.percent(task.progress)}
            </p>
            <p className="text-text-secondary">
              {t("You can close this page. The run keeps going.")}
            </p>
          </div>
        </div>
      );
    }

    const image = sampleFor(run.draft.request);
    return (
      <div className="grid items-start gap-(--space-gutter) lg:grid-cols-[minmax(0,1fr)_150px]">
        <div className="grid gap-3">
          <Still
            image={edit && side === "original" ? ORIGINAL : image}
            portrait={portrait}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-secondary text-text-secondary md:max-lg:w-full">
              {t("Sample result. No model ran.")}
            </p>
            {edit && (
              <fieldset className="flex rounded-lg bg-bg-secondary p-1 max-md:w-full">
                <legend className="visually-hidden">{t("Show")}</legend>
                {(["original", "result"] as const).map((value) => (
                  <Button
                    aria-pressed={side === value}
                    // The ring marks the choice where the fill is too faint.
                    className="max-md:flex-1 aria-pressed:border-control-border-accessible"
                    key={value}
                    onClick={() => setSide(value)}
                  >
                    {value === "original" ? t("Original") : t("Result")}
                  </Button>
                ))}
              </fieldset>
            )}
            <DownloadLink
              className="max-md:hidden lg:hidden"
              request={run.draft.request}
            />
          </div>
        </div>
        {edit ? (
          <Next
            cost={credits(creditCost(run.draft))}
            heading={t("Try next")}
            image={aquarium}
            onClick={() => props.onSuggest(AQUARIUM_PROMPT)}
            title={t("Carry an aquarium")}
          />
        ) : (
          <Next
            cost={credits(creditCost(PRESETS[1].draft))}
            heading={t("Now edit a video")}
            href={`${to(ROUTES.playground)}?start=${PRESETS[1].id}`}
            image={moss}
            title={t("Aleph 2.0 on a sample clip")}
          />
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-full flex-col gap-3 p-(--space-panel-padding)">
      <div className="flex min-h-10 items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 tabular-nums max-md:flex-1">
          {task && !isDone(task) && online && (
            <LoaderCircle
              aria-hidden
              className="flex-none animate-spin text-text-accent motion-reduce:hidden"
              size={16}
              strokeWidth={1.5}
            />
          )}
          {task?.status === "FAILED" && (
            <CircleAlert
              aria-hidden
              className="flex-none text-text-danger"
              size={16}
              strokeWidth={1.5}
            />
          )}
          {task?.status === "SUCCEEDED" && (
            <CircleCheck
              aria-hidden
              className="flex-none text-text-success"
              size={16}
              strokeWidth={1.5}
            />
          )}
          {status()}
          {/* Tablets leave the charge to the code drawer, because the pane is
              narrow. */}
          {task && isDone(task) && (
            <span className="text-secondary text-text-secondary max-md:ms-auto max-md:text-end md:max-lg:hidden">
              {t("{credits} used", { credits: credits(task.credits) })}
            </span>
          )}
        </p>
        <div className="flex flex-none gap-2">
          {run && task?.status === "SUCCEEDED" && (
            <DownloadLink
              className="max-lg:hidden"
              request={run.draft.request}
            />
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

/** One suggestion. It fills in the settings and never starts a run. */
function Next({
  heading,
  image,
  title,
  cost,
  href,
  onClick,
}: {
  heading: string;
  image: { src: string; width: number; height: number };
  title: string;
  cost: string;
  href?: string;
  onClick?: () => void;
}) {
  const { t } = useText();
  const className =
    "group grid w-full cursor-pointer gap-2 rounded-lg text-start text-text-primary no-underline max-lg:grid-cols-[72px_minmax(0,1fr)] max-lg:items-center";
  const content = (
    <>
      <img
        alt=""
        className="aspect-video w-full rounded-lg object-cover"
        height={image.height}
        src={image.src}
        width={image.width}
      />
      <span className="grid">
        <span className="group-hover:underline">{title}</span>
        <span className="text-secondary text-text-secondary">{cost}</span>
      </span>
    </>
  );
  return (
    <section className="grid gap-3">
      <div>
        <h2 className="font-medium">{heading}</h2>
        <p className="text-secondary text-text-secondary">
          {t("Fills in the prompt. Nothing runs yet.")}
        </p>
      </div>
      {href ? (
        <a className={className} href={href}>
          {content}
        </a>
      ) : (
        <button className={className} onClick={onClick} type="button">
          {content}
        </button>
      )}
    </section>
  );
}
