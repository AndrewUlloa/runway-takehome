"use client";

import { CodeSamples } from "@repo/shared/CodeSamples";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { presetById } from "@repo/shared/sim/presets";
import {
  creditCost,
  type Draft,
  MODELS,
  VIDEO_MODELS,
  type VideoModel,
  type VideoRequest,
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
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { STILLS, type Still } from "./clips";
import { useNow, useOnline } from "./hooks";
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

const RESULTS: Record<VideoModel, Still> = {
  "gen4.5": STILLS.hay,
  kling_4: STILLS.aquarium,
  seedance2_6: STILLS.hay,
  seedance2_5: STILLS.aquarium,
};

const requestFor = (model: VideoModel, prompt: string): VideoRequest => ({
  model,
  promptText: prompt,
  ratio: "1280:720",
  duration: SECONDS,
});
const draftFor = (model: VideoModel, prompt: string): Draft => ({
  request: requestFor(model, prompt),
  clipSeconds: null,
});
const costOf = (model: VideoModel) => creditCost(draftFor(model, ""));

/** One kind of credits has to cover every run. The two are never mixed. */
const sourceFor = (state: DemoState, cost: number) => {
  const funds = balance(state);
  if (funds.trial >= cost) return "trial";
  return funds.paid >= cost ? "paid" : null;
};

export const Compare = localized(function Compare() {
  const state = useDemo();
  return <Workspace state={state ?? emptyState()} />;
});

function Workspace({ state }: { state: DemoState }) {
  const { t, to, credits, dollars, trialCredits } = useText();
  const [view, setView] = useState<View>("input");
  const [failing, setFailing] = useState(false);
  const [checked, setChecked] = useState(false);
  const [notSent, setNotSent] = useState(false);
  const online = useOnline();
  const { gate, gateDialog } = useGate(
    // Phones have one in each pane.
    () =>
      [...document.querySelectorAll<HTMLElement>("[data-run]")].find((item) =>
        item.checkVisibility(),
      ) ?? null,
  );

  const comparison = state.comparison ?? START;
  const { prompt, models, runs, kept } = comparison;
  const found = (model: VideoModel) =>
    state.runs.find(({ id }) => id === runs[model]);
  const [open, setOpen] = useState(true);
  const now = useNow(open);
  const tasks = models.map((model) => {
    const run = found(model);
    return run ? readTask(run, Math.max(now, run.createdAt)) : null;
  });
  const active = tasks.some((task) => task && !isFinished(task));
  if (open !== active) setOpen(active);

  const finished = tasks.filter((task) => task?.status === "SUCCEEDED").length;
  const started = tasks.some(Boolean);
  const total = models.reduce((sum, model) => sum + costOf(model), 0);
  const funds = balance(state, now);
  const source = sourceFor(state, total);
  const short = state.account !== null && !source && !active;
  const error = checked
    ? validateDraft(draftFor(models[0], prompt), t).promptText
    : undefined;
  /** The code follows the kept result, or the first model until then. */
  const shown = kept && models.includes(kept) ? kept : models[0];

  const change = (next: Partial<Comparison>) =>
    updateDemo((current) => ({
      ...current,
      comparison: { ...(current.comparison ?? START), ...next },
    }));

  const run = (wanted: readonly VideoModel[], fails: boolean) => {
    const cost = wanted.reduce((sum, model) => sum + costOf(model), 0);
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
          draft: draftFor(model, (current.comparison ?? START).prompt),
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
    // On phones the pressed button leaves with its pane.
    requestAnimationFrame(() => {
      const { activeElement } = document;
      if (activeElement !== document.body && activeElement?.checkVisibility())
        return;
      document.querySelector<HTMLElement>('[data-view="result"]')?.focus();
    });
  };

  const ready = () => {
    setChecked(true);
    setNotSent(false);
    if (validateDraft(draftFor(models[0], prompt)).promptText) {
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

  const start = (wanted: readonly VideoModel[], fails = false) => {
    if (!ready()) return;
    const cost = wanted.reduce((sum, model) => sum + costOf(model), 0);
    gate({ terms: t("Before your first run") }, () => {
      if (state.account && !sourceFor(state, cost))
        location.assign(`${to(ROUTES.credits)}?add`);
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

  const remove = (model: VideoModel) => {
    const index = models.indexOf(model);
    const left = models.filter((other) => other !== model);
    change({ models: left, kept: kept === model ? null : kept });
    requestAnimationFrame(() =>
      (
        document.getElementById(
          `remove-${left[Math.min(index, left.length - 1)]}`,
        ) ??
        [...document.querySelectorAll<HTMLElement>("[data-add-model]")].find(
          (item) => item.checkVisibility(),
        )
      )?.focus(),
    );
  };

  const spare = VIDEO_MODELS.filter((model) => !models.includes(model));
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

  const note = () => {
    if (!state.account)
      return t("New accounts get {count} trial credits. This needs more.", {
        count: String(TRIAL_CREDITS),
      });
    if (!source)
      return t("You have {trial} left. The smallest purchase is {amount}.", {
        trial: trialCredits(funds.trial),
        amount: dollars(MINIMUM_PURCHASE_CREDITS / 100, 0),
      });
    return t("{credits} will be left after this run.", {
      credits:
        source === "trial"
          ? trialCredits(funds.trial - total)
          : credits(funds.paid - total),
    });
  };

  const control = active ? (
    <Button data-run key="run" onClick={cancel} size="lg" variant="secondary">
      {t("Cancel all")}
    </Button>
  ) : short ? (
    <ButtonLink
      data-run
      href={`${to(ROUTES.credits)}?add`}
      key="credits"
      size="lg"
      variant="primary"
    >
      {t("Add credits")}
    </ButtonLink>
  ) : (
    <Button
      data-run
      key="run"
      onClick={() => start(models, failing)}
      size="lg"
      variant="primary"
    >
      {started
        ? t("Run all {count} again", { count: String(models.length) })
        : t("Run all {count}", { count: String(models.length) })}
    </Button>
  );

  const status = () => {
    if (!started) return t("Sample results. Yours will look different.");
    if (active && !online) return t("You're offline. The runs keep going.");
    return t("{count} of {total} finished", {
      count: String(finished),
      total: String(models.length),
    });
  };

  return (
    <div className="flex h-full flex-col max-md:min-h-[calc(100dvh-var(--header))] md:grid md:grid-cols-[minmax(270px,342px)_minmax(0,1fr)] xl:grid-rows-[minmax(0,1fr)_minmax(0,240px)]">
      <ViewTabs onChange={setView} view={view} views={VIEWS} />

      <section
        aria-label={t("Input")}
        className={cn(
          "flex min-h-0 flex-col max-md:flex-1 md:border-border-default md:border-e xl:row-span-2",
          view !== "input" && "max-md:hidden",
        )}
      >
        <div className="grid min-h-0 flex-1 content-start gap-5 p-(--space-panel-padding) md:overflow-y-auto">
          <h1 className="flex min-h-10 items-center font-medium text-title">
            {t("Compare models")}
          </h1>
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
                  className="flex min-h-14 items-center gap-2 rounded-xl bg-bg-secondary py-2 ps-3 pe-3 has-[button]:pe-2"
                  key={model}
                >
                  <div className="min-w-0 flex-1">
                    <p>{MODELS[model].name}</p>
                    <p className="text-secondary text-text-secondary">
                      {t("{count} seconds, 720p", { count: String(SECONDS) })}
                    </p>
                  </div>
                  <span className="text-secondary text-text-secondary tabular-nums">
                    {credits(costOf(model))}
                  </span>
                  {models.length > FEWEST && !active && (
                    <Button
                      aria-label={t("Remove {model}", {
                        model: MODELS[model].name,
                      })}
                      id={`remove-${model}`}
                      onClick={() => remove(model)}
                      size="icon"
                    >
                      <X aria-hidden size={16} strokeWidth={1.5} />
                    </Button>
                  )}
                </li>
              ))}
            </ul>
            {add(models.length === MOST - 1 ? "w-full xl:hidden" : "w-full")}
          </div>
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
              {t("{credits} for all {count} ({price})", {
                credits: credits(total),
                count: String(models.length),
                price: dollars(total / 100),
              })}
            </p>
            <p className="text-secondary text-text-secondary">{note()}</p>
          </div>
          {control}
          <p className="text-center text-secondary text-text-secondary">
            {active
              ? t("You can leave this page while they run.")
              : t("Blocked requests can use credits.")}
          </p>
        </div>
      </section>

      <section
        aria-label={t("Results")}
        className={cn(
          "flex min-h-0 flex-col max-md:flex-1",
          view !== "result" && "max-md:hidden",
        )}
      >
        <div className="grid min-h-0 flex-1 content-start gap-4 p-(--space-panel-padding) md:overflow-y-auto">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-text-secondary" role="status">
              {status()}
            </p>
            {started && (
              <p className="text-secondary text-text-secondary">
                {t("Sample results, shown as stills. No model ran.")}
              </p>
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
                onKeep={() => change({ kept: kept === model ? null : model })}
                onRetry={() => {
                  start([model]);
                  requestAnimationFrame(() =>
                    document.getElementById(`result-${model}`)?.focus(),
                  );
                }}
                task={tasks[index]}
              />
            ))}
            {models.length === MOST - 1 && !active && (
              <div className="grid content-start justify-items-start gap-1 rounded-xl border border-border-strong border-dashed p-4 max-xl:hidden">
                <h3 className="font-medium">{t("Room for one more")}</h3>
                <p className="text-text-secondary">
                  {t("Compare up to {count} models on the same prompt.", {
                    count: String(MOST),
                  })}
                </p>
                {add("mt-3")}
              </div>
            )}
          </div>
        </div>
        {(active || !started) && (
          <div className={cn(PANE_BAR, "md:hidden")}>{control}</div>
        )}
      </section>

      <section
        aria-label={t("Code")}
        className={cn(
          "min-h-0 border-border-default max-md:flex-1 md:max-xl:col-start-2 xl:border-t",
          "md:max-xl:h-60 md:max-xl:border-t",
          view !== "code" && "max-md:hidden",
        )}
      >
        <div className="flex h-full min-h-0 flex-col max-[1439px]:[&_.code-select]:block max-[1439px]:[&_.code-tabs]:hidden xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,260px)]">
          <CodeSamples flush request={requestFor(shown, prompt)} />
          <div className="grid content-start gap-1 border-border-default p-(--space-panel-padding) max-xl:flex-none max-xl:border-t md:max-xl:hidden xl:overflow-y-auto xl:border-s">
            <h2 className="font-medium">
              {t("Code for {model}", { model: MODELS[shown].name })}
            </h2>
            <p className="text-secondary text-text-secondary">
              {t(
                "This follows the result you keep. Keep another one to change it.",
              )}
            </p>
          </div>
        </div>
      </section>
      {gateDialog}
    </div>
  );
}

function Card({
  model,
  task,
  cost,
  kept,
  locked,
  onKeep,
  onRetry,
}: {
  model: VideoModel;
  task: Task | null;
  cost: number;
  kept: boolean;
  locked: boolean;
  onKeep: () => void;
  onRetry: () => void;
}) {
  const text = useText();
  const { t, credits, seconds } = text;
  const { name } = MODELS[model];
  const still = RESULTS[model];
  const over = task?.status === "FAILED" || task?.status === "CANCELLED";
  const running = task && !isFinished(task);

  const title = (words: string) => (
    <h3
      className="font-medium outline-none"
      id={`result-${model}`}
      tabIndex={-1}
    >
      {words}
    </h3>
  );

  if (over) {
    return (
      <article className="grid content-start justify-items-start gap-1 rounded-xl bg-bg-secondary p-4">
        {title(
          task.status === "FAILED"
            ? t("{model} didn't respond", { model: name })
            : t("{model} was cancelled", { model: name }),
        )}
        <p className="text-text-secondary">
          {t("You weren't charged for it. The other results are safe.")}
        </p>
        <Button
          blocked={locked}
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
      return t("Running, {percent}", { percent: text.percent(task.progress) });
    return t("In the queue");
  };

  return (
    <article className="grid content-start gap-3">
      {running ? (
        <div className="flex aspect-video items-end rounded-xl bg-bg-secondary p-4">
          <div
            aria-label={t("{model} progress", { model: name })}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={Math.round(task.progress * 100)}
            className="h-1 flex-1 overflow-hidden rounded-full bg-bg-elevated forced-colors:border"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-text-primary transition-[width] duration-200 ease-linear motion-reduce:transition-none forced-colors:bg-[Highlight]"
              style={{ width: `${task.progress * 100}%` }}
            />
          </div>
        </div>
      ) : (
        <img
          alt={t(still.alt)}
          className="aspect-video w-full rounded-xl object-cover"
          height={still.height}
          src={still.src}
          width={still.width}
        />
      )}
      <div className="flex min-h-10 items-center justify-between gap-3">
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
                ? t("Kept: {model}", { model: name })
                : t("Keep this one: {model}", { model: name })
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
