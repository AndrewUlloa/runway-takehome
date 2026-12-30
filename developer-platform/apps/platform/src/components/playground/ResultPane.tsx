import { CopyButton } from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import {
  AQUARIUM_STILL_PROMPT,
  type Preset,
  presetById,
  presetFor,
} from "@repo/shared/sim/presets";
import { creditCost, type GenerationRequest } from "@repo/shared/sim/request";
import type { Run, Task } from "@repo/shared/sim/task";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  CircleAlert,
  CircleCheck,
  Clock,
  Download,
  LoaderCircle,
} from "lucide-react";
import { type ComponentProps, type ReactNode, type Ref, useState } from "react";
import { LINKS } from "../terms";
import { clipOf, STILLS, sampleFor } from "./clips";
import { isWithheld } from "./runs";
import { ShareButton } from "./ShareDialog";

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

/** The clip stays on screen while its edit waits, or after it failed. */
function Beside({
  image,
  title,
  titleRef,
  children,
  actions,
}: {
  image: ComponentProps<typeof Still>["image"];
  title: string;
  titleRef: Ref<HTMLHeadingElement>;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const { t } = useText();
  return (
    <div className={cn(WITH_ASIDE, "grid gap-3")}>
      <Still badge={t("Original")} image={image} />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="grid flex-1 basis-60 gap-1">
          <h2 className="font-medium outline-none" ref={titleRef} tabIndex={-1}>
            {title}
          </h2>
          <p className="text-text-secondary">{children}</p>
        </div>
        {actions}
      </div>
    </div>
  );
}

/** As wide as a result, which has suggestions at its side. */
const WITH_ASIDE = "lg:me-[calc(150px+var(--space-gutter))]";

interface Props {
  request: GenerationRequest;
  run: Run | null;
  task: Task | null;
  online: boolean;
  titleRef: Ref<HTMLHeadingElement>;
  viewCode: ReactNode;
  onEdit: () => void;
  /** Opens another starting point, with a prompt of its own if there is one. */
  onSuggest: (preset: string, prompt?: string) => void;
}

export function ResultPane(props: Props) {
  const text = useText();
  const { lang, t, credits, trialCredits, seconds } = text;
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
      if (task.credits > 0) return t("Blocked");
      return isWithheld(task) ? t("Not released") : t("Failed");
    }
    return task.status === "CANCELLED" ? t("Cancelled") : t("Queued");
  };

  const body = () => {
    if (!run || !task) {
      return (
        <Still image={sampleFor(request)} portrait={isPortrait(request)} />
      );
    }
    const portrait = isPortrait(run.draft.request);
    const edit = run.draft.request.model === "aleph2";
    const original = clipOf(run.draft.request)?.still ?? STILLS.moss;
    const waiting = t(
      "Your organization can run 1 video at a time. This one starts when the current run finishes. Waiting is free.",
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
      return edit ? (
        <Beside
          image={original}
          title={t("Waiting for a free slot")}
          titleRef={titleRef}
        >
          {waiting}
        </Beside>
      ) : (
        <Message title={t("Waiting for a free slot")} titleRef={titleRef}>
          {waiting}
        </Message>
      );
    }
    if (task.status === "CANCELLED") {
      return (
        <Message title={t("Run cancelled")} titleRef={titleRef}>
          {t(
            "Your prompt and settings are still here. The charge for this run is 0 credits.",
          )}
        </Message>
      );
    }
    if (task.status === "FAILED") {
      const cost = (run.source === "trial" ? trialCredits : credits)(
        creditCost(run.draft),
      );
      if (task.credits > 0 || isWithheld(task))
        return (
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
            title={
              task.credits > 0
                ? t("This request wasn't allowed")
                : t("The result wasn't allowed")
            }
            titleRef={titleRef}
          >
            {task.credits > 0
              ? t(
                  "It appears to break the Usage Policy. It used {credits}. Retrying the same request won't help.",
                  { credits: cost },
                )
              : t(
                  "Runway checked the finished result and didn't release it. Your {credits} are back. A different prompt may work.",
                  { credits: cost },
                )}
          </Message>
        );
      const copy = (
        <CopyButton label={t("Copy task ID")} text={task.id}>
          {t("Copy task ID")}
        </CopyButton>
      );
      const words = t(
        "Your {credits} are back. Try an input without a logo, watermark or text.",
        { credits: cost },
      );
      const heading = t("We couldn't finish this result");
      return edit ? (
        <Beside
          actions={copy}
          image={original}
          title={heading}
          titleRef={titleRef}
        >
          {words}
        </Beside>
      ) : (
        <Message actions={copy} title={heading} titleRef={titleRef}>
          {words}
        </Message>
      );
    }
    if (task.status !== "SUCCEEDED") {
      const percent = Math.round(task.progress * 100);
      const label = edit
        ? t("Editing your video")
        : run.draft.request.model === "gen4_image"
          ? t("Creating your image")
          : t("Creating your video");
      return (
        <div className={cn(WITH_ASIDE, "grid gap-3")}>
          {edit ? (
            <Still badge={t("Original")} image={original} />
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
            <p className="text-text-secondary">{t("Your prompt is saved")}</p>
          </div>
        </div>
      );
    }

    const image = sampleFor(run.draft.request);
    return (
      <div className="grid items-start gap-(--space-gutter) lg:grid-cols-[minmax(0,1fr)_150px]">
        <div className="grid gap-3">
          <Still
            image={edit && side === "original" ? original : image}
            portrait={portrait}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-secondary text-text-secondary md:max-lg:w-full">
              {t("Sample result, shown as a still. No model ran.")}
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
            <div className="flex flex-wrap gap-2 max-md:hidden lg:hidden">
              <DownloadLink request={run.draft.request} />
              <ShareButton run={run} />
            </div>
          </div>
        </div>
        <section className="grid gap-3 max-lg:grid-cols-2">
          <div className="max-lg:col-span-2">
            <h2 className="font-medium">
              {edit ? t("Try next") : t("Now edit a video")}
            </h2>
            <p className="text-secondary text-text-secondary">
              {t("Fills in the prompt. Nothing runs yet.")}
            </p>
          </div>
          {suggestions(run.draft.request).map((item) => (
            <Next
              image={item.image}
              key={item.title}
              onClick={() => props.onSuggest(item.preset, item.prompt)}
              price={credits(creditCost(presetOf(item.preset).draft))}
              title={t(item.title)}
            />
          ))}
        </section>
      </div>
    );
  };

  return (
    <div className="flex min-h-full flex-col gap-3 p-(--space-panel-padding)">
      <div className="flex min-h-10 items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 tabular-nums max-md:flex-1">
          {isQueued(task) && online && (
            <Clock
              aria-hidden
              className="flex-none text-text-accent"
              size={16}
              strokeWidth={1.5}
            />
          )}
          {task?.status === "RUNNING" && online && (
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
          {task && task.status !== "RUNNING" && (
            <span className="text-secondary text-text-secondary max-md:ms-auto max-md:text-end md:max-lg:hidden">
              {isDone(task)
                ? t("{credits} used", { credits: credits(task.credits) })
                : t("{credits} reserved", { credits: credits(task.credits) })}
            </span>
          )}
        </p>
        <div className="flex flex-none gap-2">
          {run && task?.status === "SUCCEEDED" && (
            <>
              <DownloadLink
                className="max-lg:hidden"
                request={run.draft.request}
              />
              <ShareButton className="max-lg:hidden" run={run} />
            </>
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

const isQueued = (task: Task | null) =>
  task?.status === "PENDING" || task?.status === "THROTTLED";

const presetOf = (id: string) => presetById(id) as Preset;

const SWAP = {
  preset: "swap-an-object",
  title: "Swap the truck",
  image: STILLS.hay,
};
const OVERGROW = {
  preset: "change-over-time",
  title: "Overgrow the truck",
  image: STILLS.moss,
};
const AQUARIUM = {
  preset: "create-a-still",
  title: "Aquarium still",
  image: STILLS.aquarium,
  prompt: AQUARIUM_STILL_PROMPT,
};

const suggestions = (
  request: GenerationRequest,
): readonly (typeof SWAP & { prompt?: string })[] => {
  if (request.model !== "aleph2") return [SWAP, OVERGROW];
  return [
    AQUARIUM,
    presetFor(request).id === OVERGROW.preset ? SWAP : OVERGROW,
  ];
};

/** One suggestion. It fills in the settings and never starts a run. */
const Next = ({
  image,
  title,
  price,
  onClick,
}: {
  image: { src: string; width: number; height: number };
  title: string;
  price: string;
  onClick: () => void;
}) => (
  <button
    className="group grid w-full cursor-pointer gap-2 rounded-lg text-start text-text-primary max-lg:grid-cols-[48px_minmax(0,1fr)] max-lg:items-center"
    onClick={onClick}
    type="button"
  >
    <img
      alt=""
      className="aspect-video w-full rounded-lg object-cover max-lg:aspect-square"
      height={image.height}
      src={image.src}
      width={image.width}
    />
    <span className="grid">
      <span className="group-hover:underline">{title}</span>
      <span className="text-secondary text-text-secondary">{price}</span>
    </span>
  </button>
);
