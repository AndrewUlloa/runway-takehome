"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { currentProject } from "@repo/shared/sim/projects";
import { MODELS } from "@repo/shared/sim/request";
import type { DemoState } from "@repo/shared/sim/store";
import { isFinished, type Run, readTask } from "@repo/shared/sim/task";
import { useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { DropdownMenuItem } from "@repo/shared/ui/dropdown-menu";
import { ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import { sampleFor } from "./clips";
import { useNow } from "./hooks";
import {
  CopyItem,
  ListMessage,
  ListPage,
  ListTools,
  LoadingRows,
  leaveDemoState,
  ROW,
  RowMenu,
  Thumb,
  useDemoState,
} from "./List";
import { useLogIn } from "./log-in";
import { isImage, isOver, outcomeOf, playgroundRuns } from "./runs";
import { useGate } from "./use-gate";

type Filter = "all" | "images" | "videos" | "unfinished";

/** Every playground run in the current project, by day. */
export const History = localized(function History() {
  const { t, to } = useText();
  const state = useDemo();
  const logIn = useLogIn();
  const demo = useDemoState();
  const { gate, gateDialog } = useGate(() =>
    document.getElementById("list-title"),
  );
  const title = t("History");

  if (state && !state.account)
    return (
      <ListPage title={title}>
        <ListMessage
          actions={
            <>
              <ButtonLink href={logIn} size="lg" variant="secondary">
                {t("Log in")}
              </ButtonLink>
              <Button
                onClick={() =>
                  gate(
                    {
                      signUp: {
                        title: t("Sign up to save your runs"),
                        description: t(
                          "New accounts get {count} trial credits, with no card needed.",
                          { count: "100" },
                        ),
                      },
                    },
                    () => {},
                  )
                }
                size="lg"
                variant="primary"
              >
                {t("Sign up")}
              </Button>
            </>
          }
          title={t("Log in to see your runs")}
        >
          {t(
            "We save them to your account. You can open the starting points without one.",
          )}
        </ListMessage>
        {gateDialog}
      </ListPage>
    );

  const about = state
    ? t(
        "Your playground runs in {project}, with their prompt, settings and code.",
        {
          project: currentProject(state).name,
        },
      )
    : t("Your playground runs, with their prompt, settings and code.");

  return (
    <ListPage about={about} title={title}>
      {!state || demo === "loading" ? (
        <LoadingRows label={t("Loading your history")} />
      ) : demo === "error" ? (
        <ListMessage
          actions={
            <Button onClick={leaveDemoState} size="lg" variant="primary">
              {t("Try again")}
            </Button>
          }
          title={t("We couldn't load your history")}
        >
          {t("Your runs are safe, and anything running keeps going.")}
        </ListMessage>
      ) : playgroundRuns(state).length === 0 ? (
        <ListMessage
          actions={
            <ButtonLink
              href={to(ROUTES.playground)}
              size="lg"
              variant="primary"
            >
              {t("Create something")}
            </ButtonLink>
          }
          title={t("Nothing here yet")}
        >
          {t(
            "Each playground run is saved here. You can open it again, copy its code or run it with changes.",
          )}
        </ListMessage>
      ) : (
        <Runs state={state} />
      )}
      {gateDialog}
    </ListPage>
  );
});

function Runs({ state }: { state: DemoState }) {
  const text = useText();
  const { t, count, monthDay } = text;
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const runs = playgroundRuns(state);
  const [open, setOpen] = useState(true);
  const now = useNow(open);
  const list = runs.map((run) => ({
    run,
    task: readTask(run, Math.max(now, run.createdAt)),
  }));
  const active = list.some(({ task }) => !isFinished(task));
  if (open !== active) setOpen(active);

  const query = search.trim();
  const found = list.filter(({ run, task }) => {
    const kind = {
      all: true,
      images: isImage(run),
      videos: !isImage(run),
      unfinished: isOver(task),
    }[filter];
    return (
      kind &&
      run.draft.request.promptText.toLowerCase().includes(query.toLowerCase())
    );
  });

  const today = new Date(now).toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const days = Map.groupBy(found, ({ run }) =>
    new Date(run.createdAt).toDateString(),
  );
  const dayName = (day: string, time: number) =>
    day === today
      ? t("Today")
      : day === yesterday.toDateString()
        ? t("Yesterday")
        : monthDay(time);

  const none = () => {
    if (!query)
      return {
        all: t("No runs"),
        images: t("No image runs yet"),
        videos: t("No video runs yet"),
        unfinished: t("Every run finished"),
      }[filter];
    return {
      all: t("No runs match “{query}”", { query }),
      images: t("No image runs match “{query}”", { query }),
      videos: t("No video runs match “{query}”", { query }),
      unfinished: t("No unfinished runs match “{query}”", { query }),
    }[filter];
  };

  return (
    <>
      <ListTools
        filter={filter}
        filters={[
          { value: "all", label: t("All") },
          { value: "images", label: t("Images") },
          { value: "videos", label: t("Videos") },
          { value: "unfinished", label: t("Didn't finish") },
        ]}
        onFilter={setFilter}
        onSearch={setSearch}
        placeholder={t("Search runs")}
        search={search}
        searchRef={field}
      />
      <p className="visually-hidden" role="status">
        {(query || filter !== "all") &&
          (found.length === 0
            ? none()
            : count(found.length, "{count} run", "{count} runs"))}
      </p>
      {found.length === 0 ? (
        <ListMessage
          actions={
            <Button
              onClick={() => {
                setSearch("");
                setFilter("all");
                field.current?.focus();
              }}
              size="lg"
              variant="secondary"
            >
              {query ? t("Clear search and filter") : t("Show all runs")}
            </Button>
          }
          title={none()}
        >
          {query
            ? t("Check the spelling, or clear the search and filter.")
            : t("Your other runs are under All.")}
        </ListMessage>
      ) : (
        [...days].map(([day, items]) => (
          <section key={day}>
            <h2 className="border-border-default border-b pb-2 font-medium">
              {dayName(day, items[0].run.createdAt)}
            </h2>
            <ul>
              {items.map(({ run, task }) => (
                <Row key={run.id} run={run} state={state} task={task} />
              ))}
            </ul>
          </section>
        ))
      )}
    </>
  );
}

function Row({
  state,
  run,
  task,
}: {
  state: DemoState;
  run: Run;
  task: ReturnType<typeof readTask>;
}) {
  const text = useText();
  const { t, to, clock } = text;
  const { request, clipSeconds } = run.draft;
  const title = request.promptText;
  const seconds = "duration" in request ? request.duration : clipSeconds;
  const { label, credits } = outcomeOf(run, task, text);
  const model = MODELS[request.model].name;
  const time = clock(run.createdAt);
  // The latest comparison has a page that shows its runs side by side.
  const compared = Object.values(state.comparison?.runs ?? {}).includes(run.id);
  const href = compared
    ? to(ROUTES.compare)
    : `${to(ROUTES.playground)}?run=${run.id}`;
  const quiet = "text-secondary text-text-secondary";
  return (
    <li className={ROW}>
      <Thumb
        icon={!isFinished(task) ? "clock" : isOver(task) ? "alert" : undefined}
        still={sampleFor(request)}
      />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-medium">
          <a
            className="text-text-primary no-underline after:absolute after:inset-0 hover:underline"
            href={href}
          >
            {title}
          </a>
        </h3>
        <p className="md:hidden">
          {t("{state}, {credits}", { state: label, credits })}
        </p>
        <p className={`${quiet} lg:hidden`}>
          {t("{model}, {time}", { model, time })}
        </p>
        <p className={`${quiet} max-lg:hidden`}>
          {isImage(run)
            ? t("Image, 720p")
            : t("Video, {count} seconds", { count: String(seconds) })}
        </p>
      </div>
      <p className="w-36 flex-none max-lg:hidden">{model}</p>
      <p className="w-24 flex-none tabular-nums max-lg:hidden">{time}</p>
      <div className="w-36 flex-none max-md:hidden">
        <p>{label}</p>
        <p className={`${quiet} tabular-nums`}>{credits}</p>
      </div>
      <RowMenu label={t("More for: {title}", { title })}>
        <DropdownMenuItem render={<a href={href} />}>
          <ExternalLink aria-hidden size={16} strokeWidth={1.5} />
          {t("Open")}
        </DropdownMenuItem>
        <CopyItem text={title}>{t("Copy prompt")}</CopyItem>
        <CopyItem text={run.id}>{t("Copy task ID")}</CopyItem>
      </RowMenu>
    </li>
  );
}
