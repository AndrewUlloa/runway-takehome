"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { capUse } from "@repo/shared/sim/console/ledger";
import { PRESETS, presetById, presetFor } from "@repo/shared/sim/presets";
import { currentProject, keysOf } from "@repo/shared/sim/projects";
import {
  creditCost,
  type GenerationRequest,
  MODELS,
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
  startRun,
} from "@repo/shared/sim/task";
import { purchaseLimit } from "@repo/shared/sim/tiers";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { askAdminStep, mayAccept, termsStep } from "../terms";
import { CodePane } from "./CodePane";
import { clipOf } from "./clips";
import { useNow, useOnline } from "./hooks";
import { useLogIn } from "./log-in";
import { DownloadLink, ResultPane } from "./ResultPane";
import { BlockedRun, useRoleStop } from "./Role";
import { isWithheld } from "./runs";
import { type Outcome, Settings } from "./Settings";
import { ShareButton } from "./ShareDialog";
import { Start } from "./Start";
import { type SignUpStep, signUpSteps } from "./sign-up-steps";
import { trialEnds } from "./trial";
import { PANE_BAR as bar, ViewTabs } from "./ViewTabs";

const VIEWS = [
  { id: "input", label: "Input" },
  { id: "result", label: "Result" },
  { id: "code", label: "Code" },
] as const;
type View = (typeof VIEWS)[number]["id"];

/** Changes the address without a new page, and tells the side navigation. */
const show = (path: string, search: string) => {
  history.replaceState(null, "", `${path}?${search}`);
  dispatchEvent(new PopStateEvent("popstate"));
};

const FIRST_PRESET = PRESETS[0];

/** Generations are counted over 24 rolling hours, so one frees up during the
 * day. The time is made up. */
const limitEnds = (now: number) => {
  const end = new Date(now);
  end.setHours(end.getHours() + 1, 10);
  return new Date(now).getDate() === end.getDate()
    ? end.getTime()
    : new Date(now).setHours(23, 59);
};
const nextMonth = (now: number) => {
  const date = new Date(now);
  return new Date(date.getFullYear(), date.getMonth() + 1, 1).getTime();
};

/** The visible Run or Cancel button. Phones have one in each view. */
const runButton = () =>
  [...document.querySelectorAll<HTMLElement>("[data-run]")].find((button) =>
    button.checkVisibility(),
  ) ?? null;

export const Playground = localized(function Playground({
  start,
}: {
  /** The preset to open, on a model's own address. */
  start?: string;
}) {
  const state = useDemo();
  useLayoutEffect(() => {
    if (state) delete document.documentElement.dataset.opening;
  }, [state]);
  // The address and the saved draft are known only in the browser. Without a
  // starting point or a run, this is the start page.
  const asked = new URLSearchParams(state ? location.search : "");
  if (!start && !presetById(asked.get("start")) && !asked.has("run"))
    return <Start />;
  return state ? (
    <Workspace
      key="ready"
      known
      search={location.search}
      start={start}
      state={state}
    />
  ) : (
    <Workspace known={false} search="" start={start} state={emptyState()} />
  );
});

type Step = SignUpStep | "terms" | "daily-limit" | "project-cap";

function Workspace({
  state,
  search,
  start: startId,
  known,
}: {
  /** False in the page's HTML, before the browser has read the account. */
  known: boolean;
  state: DemoState;
  search: string;
  start?: string;
}) {
  const text = useText();
  const logIn = useLogIn();
  const stop = useRoleStop("run");
  const { t, to, clock, credits, dollars, monthDay, trialCredits } = text;
  const [initial] = useState(() => {
    const params = new URLSearchParams(search);
    const run = state.runs.find(({ id }) => id === params.get("run"));
    const asked = presetById(params.get("start") ?? startId);
    const preset = (run ? presetFor(run.draft.request) : asked) ?? FIRST_PRESET;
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
  const [outcome, setOutcome] = useState<Outcome>("success");
  const [view, setView] = useState<View>(initial.runId ? "result" : "input");
  const [step, setStep] = useState<Step>("sign-up");
  const [asking, setAsking] = useState(false);
  /** Leaving the daily limit for the model picker, not for Run. */
  const [choosing, setChoosing] = useState(false);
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

  const draft = { request, clipSeconds: clipOf(request)?.seconds ?? null };
  const cost = creditCost(draft);
  const errors = validateDraft(draft, t);
  const funds = balance(state, now);
  const ready = state.account !== null && !needsTerms(state);
  // Trial runs don't count toward a project's cap.
  const { cap, used, stoppedAt } = capUse(state, state.projectId, now);
  const capped =
    funds.trial < cost &&
    funds.paid >= cost &&
    (stoppedAt !== null || (cap !== null && used + cost > cap));
  const source =
    funds.trial >= cost
      ? "trial"
      : funds.paid >= cost && !capped
        ? "paid"
        : null;

  const short = !stop && ready && !source && !active;

  const change = (next: GenerationRequest) => {
    setRequest(next);
    setNotSent(false);
    updateDemo((current) => ({
      ...current,
      drafts: { ...current.drafts, [preset.id]: next },
    }));
  };

  const choosePreset = (id: string, promptText?: string) => {
    const next = presetById(id) ?? FIRST_PRESET;
    const saved = state.drafts[id] ?? next.draft.request;
    setPreset(next);
    setRequest(promptText ? { ...next.draft.request, promptText } : saved);
    if (promptText)
      updateDemo((current) => ({
        ...current,
        drafts: {
          ...current.drafts,
          [id]: { ...next.draft.request, promptText },
        },
      }));
    setRunId(undefined);
    setChecked(false);
    show(to(ROUTES.playground), `start=${id}`);
  };

  const start = () => {
    const scenario =
      outcome === "daily-limit" || outcome === "project-cap"
        ? "success"
        : outcome;
    const next = startRun({ draft, scenario, source: source ?? "trial" });
    updateDemo((current) => ({ ...current, runs: [next, ...current.runs] }));
    setRunId(next.id);
    // A demo outcome applies once, so running again shows the recovery.
    setOutcome("success");
    setOpen(true);
    setAsking(false);
    setView("result");
    show(to(ROUTES.playground), `run=${next.id}`);
    // Phones scroll the whole page, so Result would open part of the way down.
    if (matchMedia("(width < 768px)").matches)
      requestAnimationFrame(() =>
        document.getElementById("main")?.scrollTo(0, 0),
      );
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
    else if (outcome === "daily-limit" || outcome === "project-cap") {
      ask(outcome);
      setOutcome("success");
    } else if (source) start();
    else
      location.assign(
        capped ? to(ROUTES.settings) : `${to(ROUTES.credits)}?add`,
      );
  };

  const ask = (next: Step) => {
    setChoosing(false);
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
  const blocked =
    task?.status === "FAILED" && (task.credits > 0 || isWithheld(task));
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
    // At high zoom the screen has room for one of them, so show the progress.
    if (active && innerHeight < 480)
      document
        .querySelector("[role=progressbar]")
        ?.scrollIntoView({ block: "center" });
  }, [active, cancelled, place, view]);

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
          : isWithheld(task)
            ? t("The result wasn't allowed. You weren't charged.")
            : t("We couldn't finish this result. You weren't charged."),
      CANCELLED: t("Run canceled."),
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
    if (capped)
      return t("This project's monthly cap doesn't leave enough credits.");
    const trial = trialCredits(funds.trial);
    const smallest = dollars(MINIMUM_PURCHASE_CREDITS / 100, 0);
    return source === "paid"
      ? t(
          "You have {trial} left, so this run uses your balance. {credits} will be left.",
          { trial, credits: credits(funds.paid - cost) },
        )
      : date
        ? t(
            "You have {trial}, until {date}. The smallest purchase is {amount}.",
            { trial, date, amount: smallest },
          )
        : t("You have {trial} left. The smallest purchase is {amount}.", {
            trial,
            amount: smallest,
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
      href={capped ? to(ROUTES.settings) : `${to(ROUTES.credits)}?add`}
      key="credits"
      size="lg"
      variant="primary"
    >
      {capped ? t("Project settings") : t("Add credits")}
    </ButtonLink>
  ) : stop ? (
    <BlockedRun label={stopped ? t("Run again") : t("Run")} reason={stop} />
  ) : (
    <Button data-run key="run" onClick={submit} size="lg" variant="primary">
      {stopped
        ? t("Run again")
        : ready && source === "paid"
          ? t("Run with my balance")
          : t("Run")}
    </Button>
  );

  const foot = (
    <>
      <div>
        <p className="font-medium">
          {short
            ? t("This run needs {credits} ({price})", {
                credits: credits(cost),
                price: dollars(cost / 100),
              })
            : `${credits(cost)} (${dollars(cost / 100)})`}
        </p>
        {(active || !stop) && (
          <p
            className="min-h-[2lh] text-secondary text-text-secondary tabular-nums"
            data-awaiting={!known || undefined}
          >
            {creditNote()}
          </p>
        )}
      </div>
      {runControl}
      {(active || !stop) && (
        <p className="text-center text-secondary text-text-secondary">
          {active
            ? t("You can leave this page while it runs.")
            : t("Blocked requests can use credits.")}
        </p>
      )}
    </>
  );

  const code = (
    <CodePane
      cost={run ? creditCost(run.draft) : cost}
      hasKey={keysOf(state, currentProject(state).id).some(
        ({ disabledAt, expiresAt }) =>
          disabledAt === null && (expiresAt === null || expiresAt > Date.now()),
      )}
      paid={state.purchasedCredits > 0}
      request={request}
      task={task}
    />
  );

  const steps: Record<Step, () => DialogStep> = {
    ...signUpSteps({
      text,
      logIn,
      go: setStep,
      onDone: () => (needsTerms(state) ? setStep("terms") : start()),
    }),
    terms: () => {
      const onDecline = () => setAsking(false);
      if (!mayAccept(state)) return askAdminStep({ text, state, onDecline });
      return termsStep({
        text,
        title: t("Before your first run"),
        agreed,
        setAgreed,
        onAgree: start,
        onDecline,
      });
    },
    "daily-limit": () => ({
      title: t("You've reached the daily limit for {model}", {
        model: MODELS[request.model].name,
      }),
      description: t(
        "Your organization made as many generations with {model} in the last 24 hours as Tier {tier} allows. Trial and free credits count too. Other models still work, and your draft is saved.",
        {
          model: MODELS[request.model].name,
          tier: String(purchaseLimit(state).tier),
        },
      ),
      actions: (
        <>
          <ButtonLink href={to(ROUTES.usage)} size="lg" variant="secondary">
            {t("See usage")}
          </ButtonLink>
          <Button
            data-autofocus
            onClick={() => {
              setAsking(false);
              setView("input");
              setChoosing(true);
            }}
            size="lg"
            variant="primary"
          >
            {t("Choose another model")}
          </Button>
        </>
      ),
      children: (
        <dl className="amounts">
          <div>
            <dt>{t("Next run")}</dt>
            <dd>{t("Today at {time}", { time: clock(limitEnds(now)) })}</dd>
          </div>
        </dl>
      ),
    }),
    "project-cap": () => ({
      title: t("{project} reached its monthly cap", {
        project: currentProject(state).name,
      }),
      description: t(
        "This project can spend {amount} a month, and it has. The cap resets on {date}. An owner, admin or billing admin can raise it sooner.",
        { amount: dollars(20, 0), date: monthDay(nextMonth(now)) },
      ),
      actions: (
        <>
          <ButtonLink href={to(ROUTES.usage)} size="lg" variant="secondary">
            {t("See usage")}
          </ButtonLink>
          <Button
            data-autofocus
            onClick={() => setAsking(false)}
            size="lg"
            variant="primary"
          >
            {t("Done")}
          </Button>
        </>
      ),
    }),
  };

  return (
    <div className="flex flex-col md:grid md:h-full md:grid-cols-[minmax(270px,342px)_minmax(0,1fr)] xl:grid-rows-[minmax(0,1fr)_minmax(0,300px)]">
      <ViewTabs onChange={setView} view={view} views={VIEWS} />
      <h1 className="visually-hidden">{t("Playground")}</h1>
      <p className="visually-hidden" role="status">
        {announcement()}
      </p>

      <section
        aria-label={t("Input")}
        className={cn(
          "flex min-h-0 flex-col max-md:flex-[1_0_auto] md:border-e md:border-border-default xl:row-span-2",
          view !== "input" && "max-md:hidden",
        )}
      >
        <div className="min-h-0 flex-1 md:overflow-y-auto">
          <Settings
            errors={checked ? errors : {}}
            locked={active}
            onChange={change}
            onOutcome={setOutcome}
            onPreset={choosePreset}
            outcome={outcome}
            request={request}
            title={t(preset.title)}
          />
        </div>
        <div className={bar}>
          {notSent && (
            <Alert live title={t("You're offline")} tone="warning">
              {t("Nothing was sent or charged. Reconnect, then run it again.")}
            </Alert>
          )}
          {foot}
        </div>
      </section>

      {/* Tablets scroll the result and its code together, in one column. */}
      <div className="contents md:max-xl:block md:max-xl:min-h-0 md:max-xl:overflow-y-auto">
        <section
          aria-label={t("Result")}
          className={cn(
            "flex min-h-0 flex-col max-md:flex-[1_0_auto]",
            view !== "result" && "max-md:hidden",
          )}
        >
          <div className="min-h-0 flex-1 xl:overflow-y-auto">
            <ResultPane
              online={online}
              onEdit={() => {
                setView("input");
                requestAnimationFrame(() =>
                  document.getElementById("prompt")?.focus(),
                );
              }}
              onSuggest={(id, promptText) => {
                choosePreset(id, promptText);
                setView("input");
                requestAnimationFrame(() =>
                  document.getElementById("prompt")?.focus(),
                );
              }}
              request={request}
              run={run}
              task={task}
              titleRef={title}
            />
          </div>
          {!blocked && (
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
                  {run && (
                    <div className="grid grid-cols-2 gap-2">
                      <DownloadLink request={run.draft.request} />
                      <ShareButton run={run} />
                    </div>
                  )}
                </>
              ) : (
                foot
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
          {code}
        </section>
      </div>

      <Dialog
        {...steps[step]()}
        onClose={() => setAsking(false)}
        open={asking}
        returnTo={
          choosing
            ? () => document.querySelector("[data-model] button")
            : runButton
        }
      />
    </div>
  );
}
