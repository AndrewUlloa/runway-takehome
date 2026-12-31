"use client";

import { CodeSamples } from "@repo/shared/CodeSamples";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { capUse } from "@repo/shared/sim/console/ledger";
import { presetById } from "@repo/shared/sim/presets";
import {
  COMPARE_MODELS,
  type CompareModel,
  creditCost,
  type Draft,
  MODELS,
  validateDraft,
} from "@repo/shared/sim/request";
import {
  balance,
  type Comparison,
  type DemoState,
  emptyState,
  MINIMUM_PURCHASE_CREDITS,
  TRIAL_CREDITS,
} from "@repo/shared/sim/store";
import {
  cancelRun,
  isFinished,
  readTask,
  type Scenario,
  startRun,
  type Task,
} from "@repo/shared/sim/task";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { Field, Textarea } from "@repo/shared/ui/field";
import { LoaderCircle, Plus, X } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { clipUri, LIBRARY, type Still, sampleFor } from "./clips";
import { useNow, useOnline } from "./hooks";
import { BlockedRun, RoleNote, useRoleStop } from "./Role";
import { ShareDialog } from "./ShareDialog";
import { useGate } from "./use-gate";
import { PANE_BAR, ViewTabs } from "./ViewTabs";

const SECONDS = 5;
const [FEWEST, MOST] = [2, 4];

const VIEWS = [
  { id: "input", label: "Input" },
  { id: "result", label: "Results" },
  { id: "code", label: "Code" },
] as const;
type View = (typeof VIEWS)[number]["id"];

const START: Comparison = {
  prompt: presetById("turn-text-into-a-shot")?.draft.request.promptText ?? "",
  models: ["gen4.5", "kling_4", "seedance2_6"],
  runs: {},
  kept: null,
};

/** Aleph 2.0's price and code before it has a video. */
const NO_VIDEO = "https://example.com/your-video.mp4";
const clipFor = (videoUri?: string) =>
  LIBRARY.find((clip) => clipUri(clip) === videoUri);

const draftFor = (
  model: CompareModel,
  { prompt, videoUri }: Pick<Comparison, "prompt" | "videoUri">,
): Draft =>
  model === "aleph2"
    ? {
        request: { model, videoUri: videoUri ?? NO_VIDEO, promptText: prompt },
        clipSeconds: clipFor(videoUri)?.seconds ?? SECONDS,
      }
    : {
        request: {
          model,
          promptText: prompt,
          ratio: "1280:720",
          duration: SECONDS,
        },
        clipSeconds: null,
      };

/** One kind of credits has to cover every run. The two are never mixed. Trial
 * runs don't count toward a project's cap. */
const sourceFor = (state: DemoState, cost: number, now = Date.now()) => {
  const funds = balance(state, now);
  if (funds.trial >= cost) return "trial";
  const { cap, used, stoppedAt } = capUse(state, state.projectId, now);
  if (stoppedAt !== null || (cap !== null && used + cost > cap)) return null;
  return funds.paid >= cost ? "paid" : null;
};

export const Compare = localized(function Compare() {
  const state = useDemo();
  return <Workspace known={state !== null} state={state ?? emptyState()} />;
});

function Workspace({
  state,
  known,
}: {
  state: DemoState;
  /** False in the page's HTML, before the browser has read the account. */
  known: boolean;
}) {
  const { t, to, credits, dollars, trialCredits } = useText();
  const [view, setView] = useState<View>("input");
  const [failing, setFailing] = useState(false);
  const [checked, setChecked] = useState(false);
  const [notSent, setNotSent] = useState(false);
  const [sharing, setSharing] = useState(false);
  /** Read out, because the change itself is only on screen. */
  const [said, setSaid] = useState("");
  const heard = useRef<Record<string, string>>({});
  const online = useOnline();
  const stop = useRoleStop("run");
  const shareStop = useRoleStop("share");
  const { gate, gateDialog } = useGate(
    // Phones have one in each pane.
    () =>
      [...document.querySelectorAll<HTMLElement>("[data-run]")].find((item) =>
        item.checkVisibility(),
      ) ?? null,
  );

  const comparison = state.comparison ?? START;
  const { prompt, models, runs, kept, videoUri } = comparison;
  const costOf = (model: CompareModel) =>
    creditCost(draftFor(model, comparison));
  const sum = (some: readonly CompareModel[]) =>
    some.reduce((total, model) => total + costOf(model), 0);
  const found = (model: CompareModel) =>
    state.runs.find(({ id }) => id === runs[model]);
  const [open, setOpen] = useState(true);
  const now = useNow(open);
  const tasks = models.map((model) => {
    const run = found(model);
    return run ? readTask(run, Math.max(now, run.createdAt)) : null;
  });
  const active = tasks.some((task) => task && !isFinished(task));
  if (open !== active) setOpen(active);

  // Says each finish or failure once, by name.
  useEffect(() => {
    const news: string[] = [];
    const over = tasks.filter((task) => task && isFinished(task)).length;
    models.forEach((model, index) => {
      const task = tasks[index];
      const id = runs[model];
      if (!task || !id) return;
      const before = heard.current[id];
      heard.current[id] = task.status;
      if (!before || before === task.status || !isFinished(task)) return;
      const { name } = MODELS[model];
      if (task.status === "SUCCEEDED")
        news.push(
          t("{model} finished. {count} of {total} done.", {
            model: name,
            count: String(over),
            total: String(tasks.filter(Boolean).length),
          }),
        );
      else if (task.status === "FAILED")
        news.push(
          t("{model} didn't respond. You weren't charged for it.", {
            model: name,
          }),
        );
    });
    if (news.length > 0) setSaid(news.join(" "));
  });
  useEffect(() => {
    if (active && !online) setSaid(t("You're offline. The runs keep going."));
  }, [active, online, t]);

  const finished = tasks.filter((task) => task?.status === "SUCCEEDED").length;
  const started = tasks.some(Boolean);
  const left = tasks.filter((task) => task && !isFinished(task)).length;
  const clip = clipFor(videoUri);
  /** Aleph 2.0 waits for its video, and the others can run without it. */
  const waiting = models.includes("aleph2") && !clip;
  const done = models.flatMap((model, index) => {
    const task = tasks[index];
    const run = found(model);
    return run && task?.status === "SUCCEEDED"
      ? [{ ...run.draft, elapsedMs: task.elapsedMs, shown: true }]
      : [];
  });
  /** One page has one prompt, so results from an older prompt can't join. */
  const shareable =
    !active &&
    done.length >= FEWEST &&
    done.every(
      ({ request }) => request.promptText === done[0].request.promptText,
    );
  const included = waiting
    ? models.filter((model) => model !== "aleph2")
    : models;
  const total = sum(included);
  const funds = balance(state, now);
  const source = sourceFor(state, total, now);
  const short = !stop && state.account !== null && !source && !active;
  const capped = short && funds.paid >= total;
  /** The cheapest model to leave out, so that the balance covers the rest. */
  const dropped =
    short && !waiting && models.length > FEWEST
      ? [...models]
          .sort((one, other) => costOf(one) - costOf(other))
          .find((model) => sourceFor(state, total - costOf(model), now))
      : undefined;
  const rest = models.filter((model) => model !== dropped);
  const error = checked
    ? validateDraft(draftFor(models[0], comparison), t).promptText
    : undefined;
  /** The code follows the kept result, or the first model until then. */
  const shown = kept && models.includes(kept) ? kept : models[0];

  const change = (next: Partial<Comparison>) =>
    updateDemo((current) => ({
      ...current,
      comparison: { ...(current.comparison ?? START), ...next },
    }));

  const run = (wanted: readonly CompareModel[], fails: boolean) => {
    const cost = sum(wanted);
    let sent = false;
    updateDemo((current) => {
      const source = sourceFor(current, cost);
      if (!source) return current;
      sent = true;
      const last = wanted.length - 1;
      const scenario = (index: number): Scenario => {
        if (fails && index === last) return "internal";
        // One result comes later than the others, as real models would.
        return index === 1 ? "throttled" : "success";
      };
      const created = wanted.map((model, index) =>
        startRun({
          draft: draftFor(model, current.comparison ?? START),
          scenario: scenario(index),
          source,
        }),
      );
      const before = current.comparison ?? START;
      return {
        ...current,
        runs: [...created, ...current.runs],
        comparison: {
          ...before,
          kept: wanted.includes(before.kept ?? wanted[0]) ? null : before.kept,
          runs: {
            ...before.runs,
            ...Object.fromEntries(
              wanted.map((model, index) => [model, created[index].id]),
            ),
          },
        },
      };
    });
    // A new account has only its trial credits. The button then adds credits.
    if (!sent) return;
    setOpen(true);
    setFailing(false);
    setView("result");
    // The pressed button can leave with its pane, or when the run starts.
    requestAnimationFrame(() => {
      const { activeElement } = document;
      if (
        activeElement === document.body ||
        activeElement?.closest("[role=dialog]") ||
        !activeElement?.checkVisibility()
      )
        [
          ...document.querySelectorAll<HTMLElement>(
            "[data-run], [data-view=result]",
          ),
        ]
          .find((place) => place.checkVisibility())
          ?.focus({ preventScroll: true });
      // Phones scroll the whole page, so Results would open part of the way down.
      if (matchMedia("(width < 768px)").matches)
        document.getElementById("main")?.scrollTo(0, 0);
      // At high zoom the screen has room for one of them, so show the progress.
      if (innerHeight < 480)
        document
          .getElementById(`result-${wanted[0]}`)
          ?.closest("article")
          ?.firstElementChild?.scrollIntoView({ block: "center" });
    });
  };

  const ready = () => {
    setChecked(true);
    setNotSent(false);
    if (validateDraft(draftFor(models[0], comparison)).promptText) {
      setView("input");
      requestAnimationFrame(() =>
        document.getElementById("compare-prompt")?.focus(),
      );
      return false;
    }
    if (!navigator.onLine) {
      setNotSent(true);
      setView("input");
      return false;
    }
    return true;
  };

  const start = (wanted: readonly CompareModel[], fails = false) => {
    if (!ready()) return;
    const cost = sum(wanted);
    gate({ terms: t("Before your first run") }, () => {
      if (state.account && !sourceFor(state, cost))
        location.assign(
          balance(state).paid >= cost
            ? to(ROUTES.settings)
            : `${to(ROUTES.credits)}?add`,
        );
      else run(wanted, fails);
    });
  };

  const cancel = () => {
    const open = new Set(Object.values(runs));
    updateDemo((current) => ({
      ...current,
      runs: current.runs.map((item) =>
        open.has(item.id) ? cancelRun(item) : item,
      ),
    }));
  };

  const remove = (model: CompareModel) => {
    const index = models.indexOf(model);
    const left = models.filter((other) => other !== model);
    change({ models: left, kept: kept === model ? null : kept });
    setSaid(
      t("Removed {model}. {count} of {total} models.", {
        model: MODELS[model].name,
        count: String(left.length),
        total: String(MOST),
      }),
    );
    requestAnimationFrame(() =>
      (
        (left.length > FEWEST &&
          document.getElementById(
            `remove-${left[Math.min(index, left.length - 1)]}`,
          )) ||
        [...document.querySelectorAll<HTMLElement>("[data-add-model]")].find(
          (item) => item.checkVisibility(),
        )
      )?.focus(),
    );
  };

  const spare = COMPARE_MODELS.filter((model) => !models.includes(model));
  const add = (className?: string) =>
    models.length < MOST &&
    !active && (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              className={className}
              data-add-model
              size="lg"
              variant="secondary"
            >
              <Plus aria-hidden size={16} strokeWidth={1.5} />
              {t("Add a model")}
            </Button>
          }
        />
        <DropdownMenuContent align="start">
          {spare.map((model) => (
            <DropdownMenuItem
              key={model}
              onClick={() => {
                change({ models: [...models, model] });
                // The button leaves with the last free place.
                if (models.length === MOST - 1)
                  requestAnimationFrame(() =>
                    document.getElementById(`remove-${model}`)?.focus(),
                  );
              }}
            >
              <span className="flex flex-1 items-baseline justify-between gap-4">
                {MODELS[model].name}
                <span className="text-secondary text-text-secondary">
                  {credits(costOf(model))}
                </span>
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );

  const chooseVideo = (id?: string, className?: string) => (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            className={className}
            id={id}
            size="lg"
            variant={clip ? "ghost" : "secondary"}
          >
            {clip ? t("Replace") : t("Add a video")}
          </Button>
        }
      />
      <DropdownMenuContent align="start">
        {LIBRARY.map((item) => (
          <DropdownMenuItem
            key={item.id}
            onClick={() => {
              change({ videoUri: clipUri(item) });
              // The button that opened the menu leaves or changes.
              requestAnimationFrame(() =>
                [
                  document.getElementById("compare-video"),
                  document.getElementById("result-aleph2"),
                ]
                  .find((place) => place?.checkVisibility())
                  ?.focus(),
              );
            }}
          >
            <span className="flex flex-1 items-baseline justify-between gap-4">
              {t(item.title)}
              <span className="text-secondary text-text-secondary">
                {t("{count} seconds", { count: String(item.seconds) })}
              </span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const note = () => {
    if (!state.account)
      return t("New accounts get {count} trial credits. This needs more.", {
        count: String(TRIAL_CREDITS),
      });
    if (active) {
      const running = tasks.filter((task) => task?.status === "RUNNING").length;
      const queued = tasks.filter(
        (task) => task && task.status !== "RUNNING" && !isFinished(task),
      ).length;
      return t("{finished} finished, {running} running, {waiting} waiting", {
        finished: String(finished),
        running: String(running),
        waiting: String(queued),
      });
    }
    if (capped)
      return t("This project's monthly cap doesn't leave enough credits.");
    if (dropped)
      return t("You have {credits}. Without {model}, it's {count}.", {
        credits:
          sourceFor(state, sum(rest), now) === "trial"
            ? trialCredits(funds.trial)
            : credits(funds.paid),
        model: MODELS[dropped].name,
        count: String(sum(rest)),
      });
    if (!source)
      return funds.paid > 0
        ? t("You have {credits}. This run needs more.", {
            credits: credits(funds.paid),
          })
        : t("You have {trial} left. The smallest purchase is {amount}.", {
            trial: trialCredits(funds.trial),
            amount: dollars(MINIMUM_PURCHASE_CREDITS / 100, 0),
          });
    if (waiting)
      return t("{model} adds {credits} for a {count}-second video.", {
        model: MODELS.aleph2.name,
        credits: credits(costOf("aleph2")),
        count: String(SECONDS),
      });
    return t("{credits} will be left after this run.", {
      credits:
        source === "trial"
          ? trialCredits(funds.trial - total)
          : credits(funds.paid - total),
    });
  };

  const without = (model: CompareModel, count: number) =>
    t("Run {count} without {model}", {
      count: String(count),
      model: MODELS[model].name,
    });
  const pair = models.length === 2;
  const runLabel = waiting
    ? without("aleph2", included.length)
    : started
      ? pair
        ? t("Run both again")
        : t("Run all {count} again", { count: String(models.length) })
      : pair
        ? t("Run both")
        : t("Run all {count}", { count: String(models.length) });
  const control = active ? (
    <Button data-run key="run" onClick={cancel} size="lg" variant="secondary">
      {finished === 0
        ? t("Cancel all")
        : left > 1
          ? t("Cancel the other {count}", { count: String(left) })
          : t("Cancel the last one")}
    </Button>
  ) : short ? (
    <>
      <ButtonLink
        data-run
        href={capped ? to(ROUTES.settings) : `${to(ROUTES.credits)}?add`}
        key="credits"
        size="lg"
        variant="primary"
      >
        {capped ? t("Project settings") : t("Add credits")}
      </ButtonLink>
      {dropped && (
        <Button
          onClick={() => start(rest, failing)}
          size="lg"
          variant="secondary"
        >
          {without(dropped, rest.length)}
        </Button>
      )}
    </>
  ) : stop ? (
    <BlockedRun label={runLabel} reason={stop} />
  ) : (
    <Button
      data-run
      key="run"
      onClick={() => start(included, failing)}
      size="lg"
      variant="primary"
    >
      {runLabel}
    </Button>
  );

  const share = (className: string) =>
    shareable && (
      <Button
        aria-describedby={shareStop ? "share-role" : undefined}
        blocked={shareStop !== null}
        className={className}
        data-share
        onClick={() => setSharing(true)}
        size="lg"
        variant="secondary"
      >
        {t("Share comparison")}
      </Button>
    );

  const status = () => {
    if (!started) return t("Results");
    if (active && !online) return t("You're offline. The runs keep going.");
    return t("{count} of {total} finished", {
      count: String(finished),
      total: String(models.length),
    });
  };

  return (
    <div className="flex flex-col md:grid md:h-full md:grid-cols-[minmax(270px,342px)_minmax(0,1fr)] xl:grid-rows-[minmax(0,1fr)_minmax(0,240px)]">
      <p className="visually-hidden" role="status">
        {said}
      </p>
      {/* Phones hide the pane that shows it. */}
      <h1 className="visually-hidden">{t("Compare models")}</h1>
      <ViewTabs onChange={setView} view={view} views={VIEWS} />

      <section
        aria-label={t("Input")}
        className={cn(
          "flex min-h-0 flex-col max-md:flex-[1_0_auto] md:border-border-default md:border-e xl:row-span-2",
          view !== "input" && "max-md:hidden",
        )}
      >
        <div className="grid min-h-0 flex-1 content-start gap-5 p-(--space-panel-padding) md:overflow-y-auto">
          <p
            aria-hidden
            className="flex min-h-10 items-center font-medium text-title"
          >
            {t("Compare models")}
          </p>
          <Textarea
            error={error}
            id="compare-prompt"
            label={t("Prompt")}
            onChange={(event) => change({ prompt: event.target.value })}
            readOnly={active}
            rows={5}
            value={prompt}
          />
          <div className="grid gap-2">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-medium">{t("Models")}</h2>
              <p className="text-secondary text-text-secondary">
                {t("{count} of {total}", {
                  count: String(models.length),
                  total: String(MOST),
                })}
              </p>
            </div>
            <ul className="grid gap-2">
              {models.map((model) => (
                <li
                  className="flex min-h-14 items-center gap-2 rounded-xl bg-bg-secondary py-2 ps-3 pe-2"
                  key={model}
                >
                  <div className="min-w-0 flex-1">
                    <p>{MODELS[model].name}</p>
                    {model === "aleph2" && !clip ? (
                      <p className="text-secondary text-text-warning">
                        {t("Needs a video")}
                      </p>
                    ) : (
                      <p className="text-secondary text-text-secondary">
                        {t("{count} seconds, 720p", {
                          count: String(
                            model === "aleph2" && clip ? clip.seconds : SECONDS,
                          ),
                        })}
                      </p>
                    )}
                  </div>
                  <span className="text-secondary text-text-secondary tabular-nums">
                    {credits(costOf(model))}
                  </span>
                  {/* Its place stays when a model can't be removed, so the price
                      beside it doesn't move as a run starts and ends. */}
                  <Button
                    aria-label={t("Remove {model}", {
                      model: MODELS[model].name,
                    })}
                    className={cn(
                      (active || models.length <= FEWEST) && "invisible",
                    )}
                    id={`remove-${model}`}
                    onClick={() => remove(model)}
                    size="icon"
                  >
                    <X aria-hidden size={16} strokeWidth={1.5} />
                  </Button>
                </li>
              ))}
            </ul>
            {add(models.length === MOST - 1 ? "w-full xl:hidden" : "w-full")}
          </div>
          {models.includes("aleph2") && (
            <div className="grid gap-2">
              <h2 className="font-medium">{t("Input video")}</h2>
              <p className="text-secondary text-text-secondary">
                {t("Only {model} uses it. The others work from your prompt.", {
                  model: MODELS.aleph2.name,
                })}
              </p>
              {clip ? (
                <div className="flex items-center gap-2 rounded-xl bg-bg-secondary p-2">
                  <img
                    alt=""
                    className="aspect-video w-16 flex-none rounded-md object-cover"
                    height={clip.still.height}
                    src={clip.still.src}
                    width={clip.still.width}
                  />
                  <p className="min-w-0 flex-1 wrap-anywhere">{clip.file}</p>
                  {!active && chooseVideo("compare-video", "flex-none")}
                </div>
              ) : (
                chooseVideo("compare-video", "w-full")
              )}
            </div>
          )}
          <Field
            hint={t("Only in this demo. It sets how your next run ends.")}
            id="compare-outcome"
            label={t("Demo outcome")}
          >
            <OptionSelect
              aria-describedby="compare-outcome-hint"
              disabled={active}
              id="compare-outcome"
              onChange={(value) => setFailing(value === "one")}
              options={[
                { value: "all", label: t("All finish") },
                { value: "one", label: t("One model fails") },
              ]}
              value={failing ? "one" : "all"}
              variant="field"
            />
          </Field>
        </div>
        <div className={PANE_BAR}>
          {notSent && (
            <Alert live title={t("You're offline")} tone="warning">
              {t("Nothing was sent or charged. Reconnect, then run it again.")}
            </Alert>
          )}
          <div>
            <p className="font-medium">
              {waiting
                ? t("{credits} for {count} of {total} ({price})", {
                    credits: credits(total),
                    count: String(included.length),
                    total: String(models.length),
                    price: dollars(total / 100),
                  })
                : pair
                  ? t("{credits} for both ({price})", {
                      credits: credits(total),
                      price: dollars(total / 100),
                    })
                  : t("{credits} for all {count} ({price})", {
                      credits: credits(total),
                      count: String(models.length),
                      price: dollars(total / 100),
                    })}
            </p>
            {(active || !stop) && (
              // Two lines, because what it says changes with each model and run.
              <p
                className="min-h-[2lh] text-secondary text-text-secondary tabular-nums"
                data-awaiting={!known || undefined}
              >
                {note()}
              </p>
            )}
          </div>
          {control}
          {(active || !stop) && (
            <p className="text-center text-secondary text-text-secondary">
              {active
                ? t("You can leave this page while they run.")
                : t("Blocked requests can use credits.")}
            </p>
          )}
        </div>
      </section>

      {/* Tablets scroll the results and the code together, in one column. */}
      <div className="contents md:max-xl:block md:max-xl:min-h-0 md:max-xl:overflow-y-auto">
        <section
          aria-label={t("Results")}
          className={cn(
            "flex min-h-0 flex-col max-md:flex-[1_0_auto]",
            view !== "result" && "max-md:hidden",
          )}
        >
          <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-4 p-(--space-panel-padding) xl:overflow-y-auto">
            <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <p className="flex items-center gap-2">
                {active && online && (
                  <LoaderCircle
                    aria-hidden
                    className="flex-none animate-spin text-text-accent motion-reduce:hidden"
                    size={16}
                    strokeWidth={1.5}
                  />
                )}
                {status()}
              </p>
              {started && (
                <div className="flex items-center gap-4">
                  <p className="text-secondary text-text-secondary">
                    {t("Sample results, shown as stills. No model ran.")}
                  </p>
                  {share("flex-none max-xl:hidden")}
                </div>
              )}
            </div>
            <div className="grid gap-x-(--space-gutter) gap-y-6 grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))]">
              {models.map((model, index) => (
                <Card
                  cost={costOf(model)}
                  kept={kept === model}
                  key={model}
                  locked={active}
                  model={model}
                  onKeep={() => {
                    change({ kept: kept === model ? null : model });
                    setSaid(
                      kept === model
                        ? t(
                            "No result kept. The code uses {model}, the first in your list.",
                            { model: MODELS[models[0]].name },
                          )
                        : t("Kept {model}. The code now uses it.", {
                            model: MODELS[model].name,
                          }),
                    );
                  }}
                  stop={stop}
                  onRetry={() => {
                    start([model]);
                    if (sourceFor(state, costOf(model)))
                      setSaid(
                        t("Running {model}. This uses {credits}.", {
                          model: MODELS[model].name,
                          credits: credits(costOf(model)),
                        }),
                      );
                    requestAnimationFrame(() =>
                      document.getElementById(`result-${model}`)?.focus(),
                    );
                  }}
                  ready={
                    model === "aleph2" && !clip
                      ? {
                          title: t("Add a video to edit"),
                          text: t(
                            "{model} changes a video you already have. It can't start from a prompt alone.",
                            { model: MODELS.aleph2.name },
                          ),
                          action: !active && chooseVideo(),
                        }
                      : model === dropped
                        ? {
                            title: t("Not enough credits for this one"),
                            text: t("The others would leave you {credits}.", {
                              credits:
                                sourceFor(state, sum(rest), now) === "trial"
                                  ? trialCredits(funds.trial - sum(rest))
                                  : credits(funds.paid - sum(rest)),
                            }),
                          }
                        : {
                            title: t("Ready to run"),
                            text: waiting
                              ? t("Uses only your prompt")
                              : t("Your result will appear here"),
                          }
                  }
                  still={sampleFor(
                    (
                      state.runs.find(({ id }) => id === runs[model])?.draft ??
                      draftFor(model, comparison)
                    ).request,
                  )}
                  task={tasks[index]}
                />
              ))}
              {models.length === MOST - 1 && !active && (
                <div className="flex flex-col items-start gap-1 rounded-xl border border-control-border-accessible border-dashed p-4 max-xl:hidden">
                  <h2 className="font-medium">{t("Room for one more")}</h2>
                  <p className="text-text-secondary">
                    {t("Compare up to {count} models on the same prompt.", {
                      count: String(MOST),
                    })}
                  </p>
                  {add("mt-auto")}
                </div>
              )}
            </div>
            {shareable && shareStop && (
              <RoleNote id="share-role" reason={shareStop} />
            )}
            {share("w-full xl:hidden")}
          </div>
          {(active || !started) && (
            <div className={cn(PANE_BAR, "md:hidden")}>
              {active ? (
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <p>{status()}</p>
                  {control}
                </div>
              ) : (
                control
              )}
            </div>
          )}
        </section>

        <section
          aria-label={t("Code")}
          className={cn(
            "min-h-0 border-border-default max-md:flex-[1_0_auto] md:border-t",
            view !== "code" && "max-md:hidden",
          )}
        >
          <div className="flex h-full min-h-0 flex-col max-[1439px]:[&_.code-select]:block max-[1439px]:[&_.code-tabs]:hidden xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,260px)]">
            <CodeSamples flush request={draftFor(shown, comparison).request} />
            <div className="grid content-start gap-1 border-border-default p-(--space-panel-padding) max-xl:flex-none max-xl:border-t md:max-xl:hidden xl:overflow-y-auto xl:border-s">
              <h2 className="font-medium">
                {t("Code for {model}", { model: MODELS[shown].name })}
              </h2>
              <p className="text-secondary text-text-secondary">
                {kept === shown
                  ? t(
                      "This follows the result you keep. Keep another one to change it.",
                    )
                  : t(
                      "This is the first model in your list. Keep a result to change it.",
                    )}
              </p>
            </div>
          </div>
        </section>
      </div>
      {gateDialog}
      {sharing && done.length > 0 && (
        <ShareDialog
          draft={done[0]}
          missing={models
            .filter((_, index) => tasks[index]?.status !== "SUCCEEDED")
            .map((model) => MODELS[model].name)}
          onClose={() => setSharing(false)}
          pick={kept}
          results={done}
          returnTo={() =>
            [...document.querySelectorAll<HTMLElement>("[data-share]")].find(
              (item) => item.checkVisibility(),
            ) ?? null
          }
        />
      )}
    </div>
  );
}

/** What a card says while it has no result. */
interface Ready {
  title: string;
  text: string;
  action?: ReactNode;
}

function Card({
  model,
  still,
  ready,
  task,
  cost,
  kept,
  locked,
  onKeep,
  onRetry,
  stop,
}: {
  model: CompareModel;
  /** Stands in for the result. */
  still: Still;
  ready: Ready;
  task: Task | null;
  cost: number;
  kept: boolean;
  locked: boolean;
  onKeep: () => void;
  onRetry: () => void;
  /** Why the person's role can't run it. */
  stop: string | null;
}) {
  const text = useText();
  const { t, credits, seconds } = text;
  const { name } = MODELS[model];
  const over = task?.status === "FAILED" || task?.status === "CANCELLED";
  const running = task && !isFinished(task);

  const title = (words: string) => (
    <h2
      className="font-medium outline-none"
      id={`result-${model}`}
      tabIndex={-1}
    >
      {words}
    </h2>
  );

  if (over) {
    return (
      <article className="grid content-start justify-items-start gap-1 rounded-xl bg-bg-secondary p-4">
        {title(
          task.status === "FAILED"
            ? t("{model} didn't respond", { model: name })
            : t("{model} was canceled", { model: name }),
        )}
        <p className="text-text-secondary">
          {t("You weren't charged for it. The other results are safe.")}
        </p>
        {stop && <RoleNote id={`role-${model}`} reason={stop} />}
        <Button
          aria-describedby={stop ? `role-${model}` : undefined}
          blocked={locked || stop !== null}
          className="mt-3"
          onClick={onRetry}
          size="lg"
          variant="secondary"
        >
          {t("Try again for {credits}", { credits: credits(cost) })}
        </Button>
      </article>
    );
  }

  const line = () => {
    if (!task) return credits(cost);
    if (task.status === "SUCCEEDED")
      return t("{credits}, finished in {time}", {
        credits: credits(task.credits),
        time: seconds(task.elapsedMs),
      });
    if (task.status === "RUNNING")
      return t("{credits}, {time} so far", {
        credits: credits(cost),
        time: seconds(task.elapsedMs),
      });
    return credits(cost);
  };

  return (
    <article className="grid content-start gap-3">
      {!task ? (
        <Empty text={ready.text} title={ready.title}>
          {ready.action}
        </Empty>
      ) : task.status === "RUNNING" ? (
        <Empty
          title={t("Making your video, {percent}", {
            percent: text.percent(task.progress),
          })}
        >
          <div
            aria-label={t("{model} progress", { model: name })}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={Math.round(task.progress * 100)}
            className="h-1 w-50 max-w-full overflow-hidden rounded-full bg-bg-elevated forced-colors:border"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-text-primary transition-[width] duration-200 ease-linear motion-reduce:transition-none forced-colors:bg-[Highlight]"
              style={{ width: `${task.progress * 100}%` }}
            />
          </div>
        </Empty>
      ) : running ? (
        <Empty
          text={t("It starts by itself when there's room.")}
          title={t("Waiting to start")}
        />
      ) : (
        <img
          alt={t("{model}: {text}", { model: name, text: t(still.alt) })}
          className="aspect-video w-full rounded-xl object-cover"
          height={still.height}
          src={still.src}
          width={still.width}
        />
      )}
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="min-w-0">
          {title(name)}
          <p className="text-secondary text-text-secondary tabular-nums">
            {line()}
          </p>
        </div>
        {task?.status === "SUCCEEDED" && (
          <Button
            aria-label={
              kept
                ? t("Kept, {model}", { model: name })
                : t("Keep this one, {model}", { model: name })
            }
            aria-pressed={kept}
            className="flex-none"
            onClick={onKeep}
            size="lg"
            variant="secondary"
          >
            {kept ? t("Kept") : t("Keep this one")}
          </Button>
        )}
      </div>
    </article>
  );
}

/** Fills a result's place until there is one. */
const Empty = ({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children?: ReactNode;
}) => (
  <div className="grid aspect-video content-center justify-items-center gap-1 rounded-xl bg-bg-secondary p-4 text-center">
    <p className="font-medium tabular-nums">{title}</p>
    {text && (
      <p className="max-w-65 text-balance text-secondary text-text-secondary">
        {text}
      </p>
    )}
    {children && (
      <div className="mt-2 grid justify-items-center">{children}</div>
    )}
  </div>
);
