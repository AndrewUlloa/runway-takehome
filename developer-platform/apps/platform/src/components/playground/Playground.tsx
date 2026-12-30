"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { PRESETS } from "@repo/shared/sim/presets";
import {
  creditCost,
  type GenerationRequest,
  validateDraft,
} from "@repo/shared/sim/request";
import {
  balance,
  type DemoState,
  emptyState,
  MINIMUM_PURCHASE_CREDITS,
  needsTerms,
  TRIAL_CREDITS,
} from "@repo/shared/sim/store";
import {
  cancelRun,
  isFinished,
  readTask,
  type Scenario,
  startRun,
} from "@repo/shared/sim/task";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { useEffect, useRef, useState } from "react";
import { termsStep } from "../terms";
import { CodePane } from "./CodePane";
import { useNow, useOnline } from "./hooks";
import { DownloadLink, ResultPane } from "./ResultPane";
import { Settings } from "./Settings";
import { type SignUpStep, signUpSteps } from "./sign-up-steps";
import { trialEnds } from "./trial";

const VIEWS = [
  { id: "input", label: "Input" },
  { id: "result", label: "Result" },
  { id: "code", label: "Code" },
] as const;
type View = (typeof VIEWS)[number]["id"];

/** Changes the address without a new page, and tells the side navigation. */
const show = (search: string) => {
  history.replaceState(null, "", `${location.pathname}?${search}`);
  dispatchEvent(new PopStateEvent("popstate"));
};

/** The visible Run or Cancel button. Phones have one in each view. */
const runButton = () =>
  [...document.querySelectorAll<HTMLElement>("[data-run]")].find((button) =>
    button.checkVisibility(),
  ) ?? null;

export const Playground = localized(function Playground() {
  const state = useDemo();
  // The address and the saved draft are known only in the browser.
  return state ? (
    <Workspace key="ready" search={location.search} state={state} />
  ) : (
    <Workspace search="" state={emptyState()} />
  );
});

type Step = SignUpStep | "terms" | "code";

function Workspace({ state, search }: { state: DemoState; search: string }) {
  const text = useText();
  const { t, to, credits, dollars, monthDay, trialCredits } = text;
  const [initial] = useState(() => {
    const params = new URLSearchParams(search);
    const run = state.runs.find(({ id }) => id === params.get("run"));
    const preset =
      PRESETS.find(({ id, draft }) =>
        run
          ? draft.request.model === run.draft.request.model
          : id === params.get("start"),
      ) ?? PRESETS[0];
    return {
      runId: run?.id,
      preset,
      request:
        run?.draft.request ?? state.drafts[preset.id] ?? preset.draft.request,
    };
  });
  const [preset, setPreset] = useState(initial.preset);
  const [request, setRequest] = useState<GenerationRequest>(initial.request);
  const [runId, setRunId] = useState(initial.runId);
  const [scenario, setScenario] = useState<Scenario>("success");
  const [view, setView] = useState<View>(initial.runId ? "result" : "input");
  const [step, setStep] = useState<Step>("sign-up");
  const [asking, setAsking] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [notSent, setNotSent] = useState(false);
  const online = useOnline();
  const title = useRef<HTMLHeadingElement>(null);

  const run = state.runs.find(({ id }) => id === runId) ?? null;
  const [open, setOpen] = useState(
    () => run !== null && !isFinished(readTask(run)),
  );
  const now = useNow(open);
  const task = run && readTask(run, Math.max(now, run.createdAt));
  const active = task !== null && !isFinished(task);
  if (open !== active) setOpen(active);

  const draft = { request, clipSeconds: preset.draft.clipSeconds };
  const cost = creditCost(draft);
  const errors = validateDraft(draft, t);
  const funds = balance(state, now);
  const ready = state.account !== null && !needsTerms(state);
  const source =
    funds.trial >= cost ? "trial" : funds.paid >= cost ? "paid" : null;

  const short = ready && !source && !active;

  const change = (next: GenerationRequest) => {
    setRequest(next);
    setNotSent(false);
    updateDemo((current) => ({
      ...current,
      drafts: { ...current.drafts, [preset.id]: next },
    }));
  };

  const choosePreset = (id: string) => {
    const next = PRESETS.find((item) => item.id === id) ?? PRESETS[0];
    setPreset(next);
    setRequest(state.drafts[id] ?? next.draft.request);
    setRunId(undefined);
    setChecked(false);
    show(`start=${id}`);
  };

  const start = () => {
    const next = startRun({ draft, scenario, source: source ?? "trial" });
    updateDemo((current) => ({ ...current, runs: [next, ...current.runs] }));
    setRunId(next.id);
    // A demo outcome applies once, so running again shows the recovery.
    setScenario("success");
    setOpen(true);
    setAsking(false);
    setView("result");
    show(`run=${next.id}`);
  };

  const submit = () => {
    setChecked(true);
    setNotSent(false);
    if (errors.promptText || errors.seed) {
      setView("input");
      requestAnimationFrame(() =>
        document.getElementById(errors.promptText ? "prompt" : "seed")?.focus(),
      );
      return;
    }
    if (!navigator.onLine) {
      setNotSent(true);
      setView("input");
      return;
    }
    setAgreed(false);
    if (!state.account) ask("sign-up");
    else if (needsTerms(state)) ask("terms");
    else if (source) start();
    else location.assign(`${to(ROUTES.credits)}?add`);
  };

  const ask = (next: Step) => {
    setStep(next);
    setAsking(true);
  };

  const cancel = () => {
    updateDemo((current) => ({
      ...current,
      runs: current.runs.map((item) =>
        item.id === runId ? cancelRun(item) : item,
      ),
    }));
  };

  // Run, Cancel and the view buttons replace each other. When the one with focus
  // goes, focus moves to what took its place. A run that ends on its own never
  // moves focus from anything still on screen.
  const cancelled = task?.status === "CANCELLED";
  const stopped = cancelled || task?.status === "FAILED";
  const place = `${view} ${active} ${stopped}`;
  const lastPlace = useRef(place);
  useEffect(() => {
    if (lastPlace.current === place) return;
    const { activeElement } = document;
    const lost =
      activeElement === document.body || !activeElement?.checkVisibility();
    lastPlace.current = place;
    if (!lost) return;
    const target =
      (cancelled ? title.current : runButton()) ??
      title.current ??
      document.querySelector<HTMLElement>(`[data-view="${view}"]`);
    target?.focus({ preventScroll: true });
  }, [cancelled, place, view]);

  const announcement = () => {
    if (!task) return "";
    if (active && !online) return t("You're offline. The run keeps going.");
    return {
      PENDING: t("Run started."),
      THROTTLED: t("Waiting for a free slot."),
      RUNNING: t("Running."),
      SUCCEEDED: t("Finished. The result is ready."),
      FAILED:
        task.credits > 0
          ? t("This request wasn't allowed. It used {credits}.", {
              credits: credits(task.credits),
            })
          : t("We couldn't finish this result. You weren't charged."),
      CANCELLED: t("Run cancelled."),
    }[task.status];
  };

  const creditNote = () => {
    const end = trialEnds(state, now);
    const date = end === null ? "" : monthDay(end);
    // Credits held by the open run are already taken off.
    if (active && run?.source === "trial" && date)
      return t("{credits} left after this run, until {date}", {
        credits: trialCredits(funds.trial),
        date,
      });
    if (active && run)
      return t("{credits} will be left after this run.", {
        credits:
          run.source === "trial"
            ? trialCredits(funds.trial)
            : credits(funds.paid),
      });
    if (!state.account) {
      return t("Sign up first to get {count} trial credits.", {
        count: String(TRIAL_CREDITS),
      });
    }
    if (!ready)
      return t("Accept the terms to get {count} trial credits.", {
        count: String(TRIAL_CREDITS),
      });
    if (source === "trial" && date)
      return t("{credits} left, until {date}", {
        credits: trialCredits(funds.trial),
        date,
      });
    if (source === "trial") {
      return t("{credits} will be left after this run.", {
        credits: trialCredits(funds.trial - cost),
      });
    }
    const trial = trialCredits(funds.trial);
    return source === "paid"
      ? t(
          "You have {trial} left, so this run uses your balance. {credits} will be left.",
          { trial, credits: credits(funds.paid - cost) },
        )
      : t("You have {trial} left. The smallest purchase is {amount}.", {
          trial,
          amount: dollars(MINIMUM_PURCHASE_CREDITS / 100, 0),
        });
  };

  const runControl = active ? (
    <Button
      data-run
      key="cancel"
      onClick={cancel}
      size="lg"
      variant="secondary"
    >
      {t("Cancel run")}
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
    <Button data-run key="run" onClick={submit} size="lg" variant="primary">
      {ready && source === "paid" ? t("Run with my balance") : t("Run")}
    </Button>
  );

  const code = (
    <CodePane paid={state.purchasedCredits > 0} request={request} task={task} />
  );

  const steps: Record<Step, () => DialogStep> = {
    ...signUpSteps({
      text,
      go: setStep,
      onDone: () => (needsTerms(state) ? setStep("terms") : start()),
    }),
    terms: () =>
      termsStep({
        text,
        title: t("Before your first run"),
        agreed,
        setAgreed,
        onAgree: start,
        onDecline: () => setAsking(false),
      }),
    code: () => ({
      title: t("Code for this run"),
      size: "drawer",
      actions: null,
      children: <div className="-mx-1 min-h-0">{code}</div>,
    }),
  };

  const bar =
    "sticky bottom-0 z-9 grid gap-3 [@media(height<480px)]:max-md:static border-t border-border-default bg-bg-primary p-(--space-panel-padding)";

  return (
    <div className="flex h-full flex-col max-md:min-h-[calc(100dvh-var(--header))] md:grid md:grid-cols-[minmax(270px,342px)_minmax(0,1fr)] xl:grid-rows-[minmax(0,1fr)_minmax(0,300px)]">
      <fieldset className="sticky top-(--header) z-9 flex border-b border-border-default bg-bg-primary md:hidden">
        <legend className="visually-hidden">{t("View")}</legend>
        {VIEWS.map(({ id, label }) => (
          <button
            aria-pressed={view === id}
            className="min-h-12 flex-1 cursor-pointer border-b-2 border-transparent text-text-secondary focus-visible:-outline-offset-2 aria-pressed:border-text-primary aria-pressed:font-medium aria-pressed:text-text-primary"
            data-view={id}
            key={id}
            onClick={() => setView(id)}
            type="button"
          >
            {t(label)}
          </button>
        ))}
      </fieldset>
      <h1 className="visually-hidden">{t("Playground")}</h1>
      <p className="visually-hidden" role="status">
        {announcement()}
      </p>

      <section
        aria-label={t("Input")}
        className={cn(
          "flex min-h-0 flex-col max-md:flex-1 md:border-e md:border-border-default xl:row-span-2",
          view !== "input" && "max-md:hidden",
        )}
      >
        <div className="min-h-0 flex-1 md:overflow-y-auto">
          <Settings
            errors={checked ? errors : {}}
            locked={active}
            onChange={change}
            onPreset={choosePreset}
            onScenario={setScenario}
            preset={preset.id}
            request={request}
            scenario={scenario}
            title={t(preset.title)}
          />
        </div>
        <div className={bar}>
          {notSent && (
            <Alert live title={t("You're offline")} tone="warning">
              {t("Nothing was sent or charged. Reconnect, then run it again.")}
            </Alert>
          )}
          <div>
            <p className="font-medium">
              {short
                ? t("This run needs {credits} ({price})", {
                    credits: credits(cost),
                    price: dollars(cost / 100),
                  })
                : `${credits(cost)} (${dollars(cost / 100)})`}
            </p>
            <p className="text-secondary text-text-secondary">{creditNote()}</p>
          </div>
          {runControl}
          <p className="text-center text-secondary text-text-secondary">
            {t("Blocked requests can use credits.")}
          </p>
        </div>
      </section>

      <section
        aria-label={t("Result")}
        className={cn(
          "flex min-h-0 flex-col max-md:flex-1",
          view !== "result" && "max-md:hidden",
        )}
      >
        <div className="min-h-0 flex-1 md:overflow-y-auto">
          <ResultPane
            online={online}
            onEdit={() => {
              setView("input");
              requestAnimationFrame(() =>
                document.getElementById("prompt")?.focus(),
              );
            }}
            again={ready && !source ? null : { cost, onClick: submit }}
            onSuggest={(promptText) => {
              change({ ...request, promptText });
              setView("input");
              requestAnimationFrame(() =>
                document.getElementById("prompt")?.focus(),
              );
            }}
            request={request}
            run={run}
            task={task}
            titleRef={title}
            viewCode={
              <Button
                className="max-md:hidden xl:hidden"
                onClick={() => ask("code")}
                size="lg"
                variant="secondary"
              >
                {t("View code")}
              </Button>
            }
          />
        </div>
        {!stopped && (
          <div className={cn(bar, "md:hidden")}>
            {task?.status === "SUCCEEDED" ? (
              <>
                <Button
                  onClick={() => setView("code")}
                  size="lg"
                  variant="primary"
                >
                  {t("Use in your app")}
                </Button>
                {run && <DownloadLink request={run.draft.request} />}
              </>
            ) : (
              runControl
            )}
          </div>
        )}
      </section>

      <section
        aria-label={t("Code")}
        className={cn(
          "min-h-0 border-border-default max-md:flex-1 md:max-xl:hidden xl:border-t",
          view !== "code" && "max-md:hidden",
        )}
      >
        {code}
      </section>

      <Dialog
        {...steps[step]()}
        onClose={() => setAsking(false)}
        open={asking}
        returnTo={step === "code" ? undefined : runButton}
      />
    </div>
  );
}
