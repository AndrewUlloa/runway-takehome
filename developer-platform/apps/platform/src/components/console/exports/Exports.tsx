"use client";

import { ROUTES } from "@repo/shared/content/links";
import { LOCALES } from "@repo/shared/content/locales";
import { localized, useText } from "@repo/shared/content/text";
import { addDays } from "@repo/shared/sim/console/ledger";
import type { Range } from "@repo/shared/sim/console/usage";
import { viewerOf } from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { Badge, type Tone } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { ChevronLeft, Download, Plus, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { save } from "../usage/csv";
import { useWholeAccount } from "../use-account";
import { useQuery } from "../use-query";
import { type Monthly, MonthlyDialog } from "./MonthlyDialog";
import {
  type ExportFile,
  KEEP_DAYS,
  monthStart,
  nameOf,
  rangeFor,
  rowsOf,
  type Spec,
  visible,
  write,
} from "./model";
import { NewExport } from "./NewExport";

const EXAMPLES = [
  "list",
  "empty",
  "failed",
  "unknown",
  "prepare-failed",
  "monthly-failed",
  "error",
] as const;
type Example = (typeof EXAMPLES)[number];

const PREPARE_MS = 3500;
const LOAD_MS = 900;
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** What the message at the top is about. */
type News =
  | { about: "files"; ids: string[] }
  | { about: "monthly-on" }
  | { about: "monthly-failed" }
  | null;

export const Exports = localized(function Exports() {
  const { t } = useText();
  const chosen = useQuery().get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? "list";
  const state = useWholeAccount();
  if (!state) return <Loading label={t("Loading your exports")} />;
  const names: Record<Example, string> = {
    list: t("Some files"),
    empty: t("No exports yet"),
    failed: t("An export doesn't start"),
    unknown: t("No reply when you start one"),
    "prepare-failed": t("An export doesn't finish"),
    "monthly-failed": t("A monthly export doesn't finish"),
    error: t("The page doesn't load"),
  };
  return (
    <>
      <ExampleChooser
        hint={`${t("Files are made in your browser from the demo's usage, and no email is sent.")} ${t("Changes last until you leave this page.")}`}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={example}
      />
      <Offline>
        {t("You can't make or download exports until you're connected again.")}
      </Offline>
      <ExportsPage
        example={example}
        key={`${example} ${viewerOf(state).email}`}
        state={state}
      />
    </>
  );
});

function ExportsPage({
  example,
  state,
}: {
  example: Example;
  state: DemoState;
}) {
  const text = useText();
  const { t, to, lang, day, monthDay, number, count } = text;
  const online = useOnline();
  const viewer = viewerOf(state);
  const projects = useMemo(
    () => visible(state, viewer.projects),
    [state, viewer.projects],
  );
  const measure = (spec: Spec, madeAt: number) => {
    const rows = rowsOf(state, projects, spec, madeAt, t("Playground"));
    return {
      rows: rows.length,
      bytes: new Blob([write(rows, spec.format)]).size,
    };
  };

  const [files, setFiles] = useState<ExportFile[]>(() => {
    const now = Date.now();
    const old = (
      offset: number,
      madeAt: number,
      status: ExportFile["status"],
      rest: Omit<Spec, "range">,
    ): ExportFile => {
      const from = monthStart(now, offset);
      const spec = {
        range: { from, to: addDays(monthStart(now, offset + 1), -1) },
        ...rest,
      };
      return {
        id: `old ${offset}`,
        status,
        madeAt,
        ...spec,
        ...measure(spec, madeAt),
      };
    };
    if (example === "empty") return [];
    const all = { project: "all", format: "csv" } as const;
    return [
      ...(example === "prepare-failed"
        ? [
            {
              id: "failed",
              status: "failed" as const,
              madeAt: now,
              range: rangeFor("month", now),
              grain: "hour" as const,
              ...all,
              rows: 0,
              bytes: 0,
            },
          ]
        : []),
      old(-1, addDays(now, -4), "ready", {
        grain: "request",
        project: projects[0]?.id ?? "all",
        format: "jsonl",
      }),
      ...(example === "monthly-failed"
        ? [
            {
              ...old(-1, now, "failed", { grain: "day", ...all }),
              id: "monthly",
              monthly: true,
            },
          ]
        : []),
      old(-2, addDays(monthStart(now, 0), -10), "deleted", {
        grain: "day",
        ...all,
      }),
    ];
  });
  const [monthly, setMonthly] = useState<Monthly | null>(
    example === "monthly-failed"
      ? { project: "all", grain: "day", format: "csv" }
      : null,
  );
  const [news, setNews] = useState<News>(
    example === "prepare-failed"
      ? { about: "files", ids: ["failed"] }
      : example === "monthly-failed"
        ? { about: "monthly-failed" }
        : null,
  );
  const [open, setOpen] = useState<"new" | "monthly" | null>(null);
  const [visit, setVisit] = useState(0);
  const [load, setLoad] = useState<"error" | "loading" | "done">(
    example === "error" ? "error" : "done",
  );
  const message = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const finished = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const { current } = timers;
    return () => {
      for (const timer of current) clearTimeout(timer);
    };
  }, []);
  useEffect(() => {
    if (example === "error" && load === "done") title.current?.focus();
  }, [example, load]);

  const show = (dialog: "new" | "monthly") => {
    finished.current = false;
    opener.current = document.activeElement as HTMLElement;
    setVisit((current) => current + 1);
    setOpen(dialog);
  };
  const returnTo = () =>
    finished.current ? (message.current ?? title.current) : opener.current;

  /** Works out the files, unless they were canceled first. */
  const prepare = (specs: (Spec & { id: string })[], madeAt: number) => {
    setNews({ about: "files", ids: specs.map(({ id }) => id) });
    timers.current.push(
      setTimeout(() => {
        const made = new Map(
          specs.map((spec) => [spec.id, measure(spec, madeAt)]),
        );
        setFiles((current) =>
          current.map((file) => {
            const size = made.get(file.id);
            return size && file.status === "preparing"
              ? { ...file, ...size, status: size.rows ? "ready" : "none" }
              : file;
          }),
        );
      }, PREPARE_MS),
    );
  };
  const start = (specs: Spec[]) => {
    const madeAt = Date.now();
    const made = specs.map((spec, index) => ({
      ...spec,
      id: `${madeAt} ${index}`,
    }));
    setFiles((current) => [
      ...made
        .map((spec) => ({
          ...spec,
          status: "preparing" as const,
          madeAt,
          rows: 0,
          bytes: 0,
        }))
        .reverse(),
      ...current,
    ]);
    prepare(made, madeAt);
  };
  const retry = (file: ExportFile) => {
    const madeAt = Date.now();
    setFiles((current) =>
      current.map((one) =>
        one.id === file.id ? { ...one, status: "preparing", madeAt } : one,
      ),
    );
    prepare([file], madeAt);
    title.current?.focus();
  };

  const datesOf = ({ from, to }: Range) =>
    from === monthStart(from, 0) && to === addDays(monthStart(from, 1), -1)
      ? new Date(from).toLocaleDateString(LOCALES[lang].number, {
          month: "long",
          year: "numeric",
        })
      : t("{from} to {to}", { from: day(from), to: day(to) });
  const projectOf = (id: string) =>
    projects.find((project) => project.id === id)?.name ?? "";
  /** Such as "By hour, all projects". */
  const kindOf = ({ grain, project }: Omit<Spec, "range">) => {
    const all = project === "all";
    const values = { project: projectOf(project) };
    if (grain === "day")
      return all ? t("By day, all projects") : t("By day, {project}", values);
    if (grain === "hour")
      return all ? t("By hour, all projects") : t("By hour, {project}", values);
    return all
      ? t("By request, all projects")
      : t("By request, {project}", values);
  };
  const formatOf = ({ format }: Pick<Spec, "format">) =>
    format === "csv" ? "CSV" : "JSON Lines";
  const keptUntil = ({ madeAt }: ExportFile) =>
    monthDay(addDays(madeAt, KEEP_DAYS));
  const sizeOf = (file: ExportFile) => {
    const rows = count(file.rows, "{count} row", "{count} rows");
    switch (file.status) {
      case "preparing":
        return t("Counting rows");
      case "ready":
        return t("{rows}, {size}. Kept until {date}", {
          rows,
          size:
            file.bytes < 100_000
              ? t("{count} KB", {
                  count: number(Math.max(1, Math.round(file.bytes / 1000))),
                })
              : t("{count} MB", {
                  count: number(Math.round(file.bytes / 100_000) / 10),
                }),
          date: keptUntil(file),
        });
      case "deleted":
        return t("{rows}. Deleted {date}", { rows, date: keptUntil(file) });
      default:
        return t("No file");
    }
  };
  const statusOf = ({ status }: ExportFile): [Tone, string] =>
    ({
      preparing: ["info", t("Preparing")] as [Tone, string],
      ready: ["success", t("Ready")] as [Tone, string],
      failed: ["danger", t("Didn't finish")] as [Tone, string],
      none: ["neutral", t("No rows")] as [Tone, string],
      deleted: ["neutral", t("File deleted")] as [Tone, string],
    })[status];

  const actionOf = (file: ExportFile, className?: string) => {
    const what = `${datesOf(file.range)}, ${kindOf(file)}`;
    const button = (label: string, press: () => void, download = false) => (
      <Button
        aria-label={`${label}, ${what}`}
        blocked={!online}
        className={className}
        onClick={press}
        size="page"
        variant="secondary"
      >
        {download && <Download {...icon} />}
        {label}
      </Button>
    );
    switch (file.status) {
      case "preparing":
        return button(t("Cancel"), () => {
          setFiles((current) => current.filter(({ id }) => id !== file.id));
          setNews(null);
          title.current?.focus();
        });
      case "ready":
        return button(
          t("Download"),
          () =>
            save(
              nameOf(file),
              new Blob(
                [
                  write(
                    rowsOf(state, projects, file, file.madeAt, t("Playground")),
                    file.format,
                  ),
                ],
                {
                  type:
                    file.format === "csv"
                      ? "text/csv;charset=utf-8"
                      : "application/jsonl",
                },
              ),
            ),
          true,
        );
      case "failed":
        return button(t("Try again"), () => retry(file));
      case "deleted":
        return button(t("Make it again"), () => {
          start([
            {
              range: file.range,
              grain: file.grain,
              project: file.project,
              format: file.format,
            },
          ]);
          title.current?.focus();
        });
      default:
        return null;
    }
  };

  if (load === "loading") return <Loading label={t("Loading your exports")} />;

  const back = (
    <a className="back" href={to(ROUTES.usage)}>
      <ChevronLeft {...icon} />
      {t("Usage")}
    </a>
  );
  if (load === "error")
    return (
      <>
        <div className="grid gap-1">
          {back}
          <div className="console-head">
            <div>
              <h1>{t("We couldn't load your exports")}</h1>
              <p>
                {t("Files that are ready are still safe.")}{" "}
                {t("If it happens again, contact support.")}
              </p>
            </div>
          </div>
        </div>
        <div className="row-buttons">
          <Button
            blocked={!online}
            onClick={() => {
              setLoad("loading");
              timers.current.push(setTimeout(() => setLoad("done"), LOAD_MS));
            }}
            size="page"
            variant="primary"
          >
            <RefreshCw {...icon} />
            {t("Try again")}
          </Button>
          <ButtonLink href={to(ROUTES.help)} size="page" variant="ghost">
            {t("Contact support")}
          </ButtonLink>
        </div>
      </>
    );

  const now = Date.now();
  const next = monthDay(monthStart(now, 1));
  const lastMonth = files.find((file) => file.monthly);
  const told =
    news?.about === "files"
      ? files.filter(({ id }) => news.ids.includes(id))
      : [];
  const [first] = told;
  const notice = (): {
    tone: "info" | "success" | "danger" | "neutral";
    title: string;
    body: string;
    retry?: ExportFile;
  } | null => {
    if (news?.about === "monthly-on")
      return {
        tone: "success",
        title: t("Monthly exports are on"),
        body: `${t("On {date} we'll prepare this month, and email you when it's ready, or if something goes wrong.", { date: next })}`,
      };
    if (news?.about === "monthly-failed" && lastMonth?.status === "failed")
      return {
        tone: "danger",
        title: t("The last monthly export didn't finish"),
        body: `${t("We tried 3 times, and emailed you.")} ${t("The next one is still planned for {date}.", { date: next })}`,
        retry: lastMonth,
      };
    if (!first) return null;
    if (told.some(({ status }) => status === "preparing"))
      return {
        tone: "info",
        title:
          told.length > 1
            ? t("We're preparing your exports")
            : t("We're preparing your export"),
        body: `${t("You can use the rest of this page while it runs.")} ${t("We'll email {email} when it's ready, or if something goes wrong.", { email: viewer.email })}`,
      };
    if (first.status === "failed")
      return {
        tone: "danger",
        title: t("We couldn't finish your export"),
        body: `${t("Something went wrong on our side.")} ${t("Try again, or contact support.")}`,
        retry: first,
      };
    if (told.every(({ status }) => status === "none"))
      return {
        tone: "neutral",
        title: t("There was nothing to export"),
        body: `${t("Nothing was charged in these dates.")} ${t("Choose other dates or projects.")}`,
      };
    return {
      tone: "success",
      title:
        told.length > 1
          ? t("Your exports are ready")
          : t("Your export is ready"),
      body: `${t("Download it before {date}.", { date: keptUntil(first) })} ${t("We delete the file then.")}`,
    };
  };
  const shown = notice();
  const { retry: again } = shown ?? {};
  const make = (size: "page" | "lg") => (
    <Button
      blocked={!online}
      className={size === "page" ? "max-md:w-full" : undefined}
      onClick={() => show("new")}
      size={size}
      variant="primary"
    >
      <Plus {...icon} />
      {t("New export")}
    </Button>
  );

  return (
    <>
      {shown && (
        <Notice
          action={
            again && (
              <Button
                blocked={!online}
                onClick={() => retry(again)}
                size="page"
                variant="secondary"
              >
                {again.monthly ? t("Make it now") : t("Try again")}
              </Button>
            )
          }
          quiet
          ref={message}
          title={shown.title}
          tone={shown.tone}
        >
          {shown.body}
        </Notice>
      )}
      <p className="visually-hidden" role="status">
        {news?.about === "files" ? shown?.title : ""}
      </p>
      <div className="grid gap-1">
        {back}
        <div className="console-head">
          <div>
            <h1 ref={title} tabIndex={-1}>
              {t("Exports")}
            </h1>
            <p>
              {t("Usage files for the projects you can see.")}{" "}
              {t("Only you can download yours.")}
            </p>
          </div>
          {files.length > 0 && (
            <div className="console-buttons">{make("page")}</div>
          )}
        </div>
      </div>
      {files.length === 0 ? (
        <Message actions={make("lg")} title={t("No exports yet")}>
          {t("Export usage by day, hour or request.")}{" "}
          {t(
            "For what's on the Usage page now, Export there has a quicker download.",
          )}
        </Message>
      ) : (
        <section aria-labelledby="files" className="console-section">
          <h2 id="files">{t("Your files")}</h2>
          <table className="figures max-md:hidden" data-kind="exports">
            <caption className="visually-hidden">{t("Your files")}</caption>
            <thead>
              <tr>
                <th scope="col">{t("Export")}</th>
                <th className="max-xl:hidden" scope="col">
                  {t("Format")}
                </th>
                <th scope="col">{t("File")}</th>
                <th scope="col">{t("Status")}</th>
                <td />
              </tr>
            </thead>
            <tbody>
              {files.map((file) => {
                const [tone, label] = statusOf(file);
                return (
                  <tr key={file.id}>
                    <th scope="row">
                      <span className="font-medium">
                        {datesOf(file.range)}
                        {file.monthly && t(", monthly")}
                      </span>
                      <small>
                        {kindOf(file)}
                        <span className="xl:hidden">, {formatOf(file)}</span>
                      </small>
                    </th>
                    <td className="max-xl:hidden">{formatOf(file)}</td>
                    <td>{sizeOf(file)}</td>
                    <td>
                      <Badge plain tone={tone}>
                        {label}
                      </Badge>
                    </td>
                    <td>{actionOf(file)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <ul className="export-cards md:hidden">
            {files.map((file) => {
              const [tone, label] = statusOf(file);
              return (
                <li key={file.id}>
                  <div>
                    <p className="font-medium">
                      {datesOf(file.range)}
                      {file.monthly && t(", monthly")}
                    </p>
                    <Badge plain tone={tone}>
                      {label}
                    </Badge>
                  </div>
                  <p className="row-body">
                    {kindOf(file)}, {formatOf(file)}
                  </p>
                  <p className="row-body">{sizeOf(file)}</p>
                  {actionOf(file, "mt-3 w-full")}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <section aria-labelledby="monthly" className="console-section">
        <h2 id="monthly">{t("Every month")}</h2>
        <div className="emails-address">
          <div>
            <p className="row-title font-medium">
              {t("Monthly export")}
              <Badge plain tone={monthly ? "success" : "neutral"}>
                {monthly ? t("On") : t("Off")}
              </Badge>
            </p>
            <p className="row-body">
              {monthly
                ? `${kindOf(monthly)}, ${formatOf(monthly)}. ${t("Next on {date}.", { date: next })}`
                : t("We prepare last month's usage on the 1st and email you.")}
            </p>
          </div>
          <Button
            aria-label={
              monthly
                ? t("Change monthly exports")
                : t("Set up monthly exports")
            }
            blocked={!online}
            onClick={() => show("monthly")}
            size="page"
            variant="secondary"
          >
            {monthly ? t("Change") : t("Set up")}
          </Button>
        </div>
      </section>
      <NewExport
        fault={example === "failed" || example === "unknown" ? example : null}
        key={`new ${visit}`}
        onClose={() => setOpen(null)}
        onStart={(specs) => {
          finished.current = true;
          start(specs);
          setOpen(null);
        }}
        open={open === "new"}
        projects={projects}
        returnTo={returnTo}
        state={state}
      />
      <MonthlyDialog
        key={`monthly ${visit}`}
        monthly={monthly}
        onClose={() => setOpen(null)}
        onSave={(saved) => {
          finished.current = saved !== null;
          setMonthly(saved);
          setNews(saved ? { about: "monthly-on" } : null);
          setOpen(null);
        }}
        open={open === "monthly"}
        projects={projects}
        returnTo={returnTo}
      />
    </>
  );
}
