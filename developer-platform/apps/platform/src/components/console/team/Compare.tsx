import { ROUTES } from "@repo/shared/content/links";
import { type Text, useText } from "@repo/shared/content/text";
import { OFFLINE_ID } from "@repo/shared/lib/use-online";
import { lastUpdate, requestsOf } from "@repo/shared/sim/console/ledger";
import {
  addTogether,
  change,
  daysIn,
  paceOf,
  type Usage,
  usageOf,
} from "@repo/shared/sim/console/usage";
import { DAY_MS } from "@repo/shared/sim/keys";
import { cappedOf } from "@repo/shared/sim/limits";
import {
  firstName,
  may,
  organizationOf,
  viewerOf,
  whoMay,
} from "@repo/shared/sim/organization";
import { keysOf, type Project, projectsOf } from "@repo/shared/sim/projects";
import { balance, type DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  Ban,
  ChartColumn,
  type LucideIcon,
  RefreshCw,
  TriangleAlert,
} from "lucide-react";
import { useOnline } from "../../playground/hooks";
import { Filter } from "../Filter";
import { Message } from "../Message";
import { Notice } from "../Notice";
import { Stat } from "../Stat";
import { CHART_COLORS, UsageChart } from "../UsageChart";
import { namesOf, type Preset, rangeOf } from "../usage/dates";
import { type Console, keyName, useClock } from "../use-console";
import { setQuery, useQuery } from "../use-query";
import { seenProjects } from "./roles";

const DATES = ["7", "30", "month", "last-month"] as const satisfies Preset[];
const EXPIRING_DAYS = 14;
/** A smaller change isn't worth a line of its own. */
const NOTABLE_SHARE = 0.25;
const NOTABLE_CREDITS = 50;
const MOST_CHANGES = 3;
/** How far behind usage is in the example. */
const LATE_MS = 5 * 60 * 60 * 1000;

interface Row {
  project: Project;
  usage: Usage;
  color: string;
  keys: number;
  requests: number;
  finished: number;
  failed: number;
  lastAt: number | null;
}

function rowsOf(
  state: DemoState,
  projects: readonly Project[],
  range: Usage["range"],
  now: number,
): Row[] {
  const upTo = lastUpdate(now);
  const end = Math.min(upTo, range.to + 1.5 * DAY_MS);
  const colorOf = new Map(
    projects.map(({ id }, index) => [
      id,
      CHART_COLORS[Math.min(index, CHART_COLORS.length - 1)],
    ]),
  );
  return projects
    .map((project) => {
      const all = requestsOf(state, project.id, now, 90).filter(
        ({ trial }) => !trial,
      );
      const within = all.filter(
        ({ sentAt }) =>
          sentAt >= range.from &&
          sentAt < end &&
          new Date(sentAt).setHours(0, 0, 0, 0) <= range.to,
      );
      const failed = within.filter(({ status }) => status === "failed").length;
      return {
        project,
        usage: usageOf(state, project.id, range, {}, now),
        color: colorOf.get(project.id) as string,
        keys: keysOf(state, project.id).length,
        requests: within.length,
        finished:
          failed + within.filter(({ status }) => status === "succeeded").length,
        failed,
        lastAt: all[0]?.sentAt ?? null,
      };
    })
    .sort((a, b) => b.usage.credits - a.usage.credits);
}

const success = ({ finished, failed }: Pick<Row, "finished" | "failed">) =>
  (finished - failed) / finished;

/** Every project this person can see, side by side. `?example=late` shows it
 * while usage is behind, and `?example=error` when it can't load. */
export function Compare({ state }: Console) {
  const text = useText();
  const { t, to, clock, count, number, percent, lang, textLang } = text;
  const online = useOnline();
  const clockNow = useClock(30_000);
  const query = useQuery();
  const example = query.get("example");

  const viewer = viewerOf(state);
  const { name: organization } = organizationOf(state);
  const projects = seenProjects(state);
  const everyone = projects.length === seenProjects(state, true).length;

  if (example === "error")
    return (
      <>
        <div className="console-head">
          <div>
            <h1>{t("Overview")}</h1>
          </div>
        </div>
        <Message
          actions={
            <>
              <Button
                onClick={() => {
                  setQuery({ example: null });
                  document.getElementById("main")?.focus();
                }}
                size="lg"
                variant="primary"
              >
                <RefreshCw aria-hidden size={16} strokeWidth={1.5} />
                {t("Try again")}
              </Button>
              <ButtonLink href={to(ROUTES.help)} size="lg" variant="ghost">
                {t("Contact support")}
              </ButtonLink>
            </>
          }
          title={t("We couldn't load the overview")}
        >
          {t("Your projects and keys are not affected.")}{" "}
          {t("If it happens again, contact support with request {id}.", {
            id: "9a17-30fd",
          })}
        </Message>
      </>
    );

  const late = example === "late";
  const now = late ? clockNow - LATE_MS : clockNow;
  const preset = DATES.find((one) => one === query.get("dates")) ?? "7";
  const range = rangeOf({ preset }, clockNow);
  const names = namesOf({ preset }, text);
  const days = daysIn(range);
  const rows = rowsOf(state, projects, range, now);
  const total = addTogether(rows.map(({ usage }) => usage));
  const requests = rows.reduce((sum, row) => sum + row.requests, 0);
  const finished = rows.reduce((sum, row) => sum + row.finished, 0);
  const failed = rows.reduce((sum, row) => sum + row.failed, 0);
  const none = requests === 0;
  const running = late && preset !== "last-month";

  const { paid } = balance(state, clockNow);
  const daysLeft = Math.round(paceOf(state, paid, clockNow).daysLeft ?? 0);
  const rise = change(total.credits, total.previous);
  const compared = running
    ? new Date(lastUpdate(now)).getDate() === new Date(clockNow).getDate()
      ? t("Up to {time} today", { time: clock(lastUpdate(now)) })
      : t("Up to {time} yesterday", { time: clock(lastUpdate(now)) })
    : rise === null
      ? t("None in the days before")
      : Math.abs(rise) < 0.005
        ? t("The same as before")
        : rise > 0
          ? t("{percent} more than {count}", {
              percent: percent(rise, 0),
              count: number(total.previous),
            })
          : t("{percent} less than {count}", {
              percent: percent(-rise, 0),
              count: number(total.previous),
            });
  const nothing = t("None in these dates");
  const helpers = new Intl.ListFormat(textLang ?? lang, {
    type: "disjunction",
  }).format(
    whoMay(state, "people")
      .slice(0, 2)
      .map(({ name }) => firstName(name)),
  );

  const biggest = Math.max(1, ...rows.map(({ usage }) => usage.credits));
  const usageLink = `${to(ROUTES.usage)}?dates=${preset}`;
  const pick = (projectId: string) => () =>
    updateDemo((before) => ({ ...before, projectId }));
  const changeOf = ({ usage }: Row) => {
    if (usage.credits === 0 && usage.previous === 0) return t("No usage");
    if (running) return t("Not complete");
    const by = change(usage.credits, usage.previous);
    return by === null ? t("New") : percent(by, 0, true);
  };
  const rateOf = (row: Row) =>
    row.finished === 0 ? t("None") : percent(success(row), 1);
  const link = ({ project }: Row) => (
    <a className="project-link" href={usageLink} onClick={pick(project.id)}>
      {project.name}
    </a>
  );
  const amount = ({ usage, color }: Row) => (
    <span className="project-credits">
      <span aria-hidden className="share-bar">
        {usage.credits > 0 && (
          <span
            style={{
              background: color,
              width: `${(usage.credits / biggest) * 100}%`,
            }}
          />
        )}
      </span>
      <span>{number(usage.credits)}</span>
    </span>
  );

  return (
    <>
      {online ? (
        late && (
          <Notice
            action={
              <ButtonLink
                href={to(ROUTES.status)}
                size="page"
                variant="secondary"
              >
                {t("View status")}
              </ButtonLink>
            }
            quiet
            title={t("Usage is running late")}
            tone="warning"
          >
            {t("Totals are complete up to {time}.", {
              time: clock(lastUpdate(now)),
            })}{" "}
            {t("Requests after that will appear once we catch up.")}{" "}
            {t("Your balance is correct.")}
          </Notice>
        )
      ) : (
        <Notice id={OFFLINE_ID} title={t("You're offline")} tone="warning">
          {t("These totals are from {time}.", { time: clock(lastUpdate(now)) })}{" "}
          {t("The buttons on this page are off until you're connected again.")}
        </Notice>
      )}
      <div className="console-head">
        <div>
          <h1>{t("Overview")}</h1>
          <p>
            {everyone
              ? count(
                  days,
                  "All the projects in {organization}, compared with the day before.",
                  "All the projects in {organization}, compared with the {count} days before.",
                  { organization },
                )
              : `${count(projects.length, "The project in {organization} you can see.", "The {count} projects in {organization} you can see.", { organization })} ${t("Ask {people} if you need another.", { people: helpers })}`}
          </p>
        </div>
        <Filter
          disabled={!online}
          label={t("Dates")}
          onChange={(next) => setQuery({ dates: next === "7" ? null : next })}
          options={DATES.map((value) => ({
            value,
            label: namesOf({ preset: value }, text).label,
          }))}
          value={preset}
        />
      </div>
      <div className="overview-stats">
        <Stat
          label={t("Credits")}
          note={none ? nothing : compared}
          value={number(total.credits)}
        />
        <Stat
          label={t("Requests")}
          note={
            none
              ? nothing
              : count(
                  projects.length,
                  "In {count} project",
                  "In {count} projects",
                )
          }
          value={number(requests)}
        />
        <Stat
          label={t("Successful")}
          note={
            finished === 0
              ? t("No requests to measure")
              : t("{failed} of {count} failed", {
                  failed: number(failed),
                  count: number(finished),
                })
          }
          value={
            finished === 0
              ? t("None")
              : percent(success({ finished, failed }), 1)
          }
        />
        <Stat
          label={t("Credits left")}
          note={
            daysLeft > 0
              ? count(
                  daysLeft,
                  "About {count} day, for all projects",
                  "About {count} days, for all projects",
                )
              : t("Shared by all projects")
          }
          value={number(paid)}
        />
      </div>
      <p className="visually-hidden" role="status">
        {t("{credits}, {dates}", {
          credits: text.credits(total.credits),
          dates: names.inline,
        })}
      </p>
      {none ? (
        <Message
          actions={
            preset !== "30" && (
              <Button
                blocked={!online}
                onClick={() => {
                  setQuery({ dates: "30" });
                  // This button goes away.
                  document.getElementById("main")?.focus();
                }}
                size="lg"
                variant="primary"
              >
                {t("Show last 30 days")}
              </Button>
            )
          }
          title={t("No usage in these dates")}
        >
          {t("Nobody sent a request in any project then.")}{" "}
          {t("Choose other dates to see earlier usage.")}
        </Message>
      ) : (
        <section aria-labelledby="by-day" className="console-section">
          <h2 id="by-day">{t("Credits by day")}</h2>
          <UsageChart
            dates={names.inline}
            everyDay={days <= 7}
            series={rows.map(({ project, usage, color }) => ({
              id: project.id,
              name: project.name,
              color,
              days: usage.days.map(({ credits }) => credits),
            }))}
            size="home"
            usage={total}
          />
        </section>
      )}
      <section aria-labelledby="projects-title" className="console-section">
        <h2 id="projects-title">{t("Projects")}</h2>
        <table className="figures max-md:hidden" data-kind="projects">
          <caption className="visually-hidden">
            {t("Projects, {dates}", { dates: names.inline })}
          </caption>
          <thead>
            <tr>
              <th scope="col">{t("Project")}</th>
              <th data-number scope="col">
                {t("Credits")}
              </th>
              <th data-number scope="col">
                {t("Change")}
              </th>
              <th className="max-lg:hidden" data-number scope="col">
                {t("Requests")}
              </th>
              <th data-number scope="col">
                {t("Successful")}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.project.id}>
                <th scope="row">
                  {link(row)}
                  <small>
                    {count(row.keys, "{count} key", "{count} keys")}
                  </small>
                </th>
                <td data-number>{amount(row)}</td>
                <td data-number>{changeOf(row)}</td>
                <td className="max-lg:hidden" data-number>
                  {number(row.requests)}
                </td>
                <td data-number>{rateOf(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="project-cards md:hidden">
          {rows.map((row) => (
            <li key={row.project.id}>
              <p>
                {link(row)}
                <span>{changeOf(row)}</span>
              </p>
              {amount(row)}
              <p>
                {row.requests === 0
                  ? count(row.keys, "{count} key", "{count} keys")
                  : `${count(row.requests, "{count} request", "{count} requests")}, ${t("{percent} successful", { percent: rateOf(row) })}`}
              </p>
            </li>
          ))}
        </ul>
      </section>
      {!none && !late && (
        <Actions
          online={online}
          rows={changesIn(rows, days, state, usageLink, now, text)}
          title={t("What changed")}
        />
      )}
      <Actions
        online={online}
        rows={attentionIn(state, projects, may(viewer, "keys"), clockNow, text)}
        title={t("Needs attention")}
      />
    </>
  );
}

interface Action {
  id: string;
  projectId: string;
  Icon: LucideIcon;
  tone?: "warning" | "danger";
  title: string;
  body: string;
  label: string;
  href: string;
}

/** Things to look into, each with one button. */
function Actions({
  title,
  rows,
  online,
}: {
  title: string;
  rows: readonly Action[];
  online: boolean;
}) {
  if (rows.length === 0) return null;
  return (
    <section aria-label={title} className="console-section">
      <h2>{title}</h2>
      <ul className="console-rows">
        {rows.map(({ id, projectId, Icon, tone, title, body, label, href }) => (
          <li key={id}>
            <Icon aria-hidden data-tone={tone} size={16} strokeWidth={1.5} />
            <div>
              <p className="font-medium">{title}</p>
              <p className="row-body">{body}</p>
            </div>
            <ButtonLink
              aria-label={`${label}, ${title}`}
              blocked={!online}
              href={href}
              onClick={() => updateDemo((before) => ({ ...before, projectId }))}
              size="page"
              variant="secondary"
            >
              {label}
            </ButtonLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The projects that moved most, the largest first. */
function changesIn(
  rows: readonly Row[],
  days: number,
  state: DemoState,
  href: string,
  now: number,
  text: Text,
): Action[] {
  const { t, ago, count, number, percent } = text;
  return rows
    .map((row) => ({
      row,
      by: row.usage.credits - row.usage.previous,
      share: change(row.usage.credits, row.usage.previous),
    }))
    .filter(
      ({ by, share }) =>
        share !== null &&
        Math.abs(share) >= NOTABLE_SHARE &&
        Math.abs(by) >= NOTABLE_CREDITS,
    )
    .sort((a, b) => Math.abs(b.by) - Math.abs(a.by))
    .slice(0, MOST_CHANGES)
    .map(({ row: { project, usage, lastAt }, by, share }) => {
      const top = [...usage.keys].sort(
        (a, b) => b.credits - b.previous - (a.credits - a.previous),
      )[0];
      const most = top && (top.credits - top.previous) * 2 > by;
      const values = {
        project: project.name,
        percent: percent(Math.abs(share ?? 0), 0),
      };
      return {
        id: project.id,
        projectId: project.id,
        Icon: ChartColumn,
        title:
          by > 0
            ? t("{project} used {percent} more credits", values)
            : t("{project} used {percent} less", values),
        body:
          by > 0
            ? `${count(
                days,
                "{amount} more than the day before.",
                "{amount} more than the {count} days before.",
                { amount: number(by) },
              )}${most ? ` ${t("Most came from one key, {key}.", { key: keyName(top.id, keysOf(state, project.id), text) })}` : ""}`
            : `${t("{credits}, down from {before}.", {
                credits: text.credits(usage.credits),
                before: number(usage.previous),
              })}${lastAt ? ` ${t("Its last request was {time}.", { time: ago(Math.min(lastAt, now)) })}` : ""}`,
        label: t("See usage"),
        href,
      };
    });
}

/** Keys that stop soon, and caps that stopped requests. */
function attentionIn(
  state: DemoState,
  projects: readonly Project[],
  manages: boolean,
  now: number,
  { t, to, count, credits, month, monthDay }: Text,
): Action[] {
  const keyLink = (id: string) =>
    `${to(ROUTES.keys)}?key=${encodeURIComponent(id)}`;
  const expiring = projects.flatMap(({ id: projectId, name: project }) =>
    keysOf(state, projectId).flatMap((key): Action[] => {
      const { id, name, disabledAt, expiresAt } = key;
      if (disabledAt !== null || expiresAt === null || expiresAt <= now)
        return [];
      const days = Math.ceil((expiresAt - now) / DAY_MS);
      if (days > EXPIRING_DAYS) return [];
      return [
        {
          id,
          projectId,
          Icon: TriangleAlert,
          tone: "warning",
          title: count(
            days,
            "{name} expires in {count} day",
            "{name} expires in {count} days",
            { name },
          ),
          body: `${t("In {project}.", { project })} ${t("Rotate it before {date} to avoid downtime.", { date: monthDay(expiresAt) })}`,
          label: manages ? t("Rotate key") : t("View key"),
          href: manages
            ? `${to(ROUTES.keys)}?key=${encodeURIComponent(id)}&rotate`
            : keyLink(id),
        },
      ];
    }),
  );
  const buys = may(viewerOf(state), "credits");
  const capped = cappedOf(state, now)
    .filter(
      ({ projectId, use }) =>
        use.stoppedAt !== null && projects.some(({ id }) => id === projectId),
    )
    .map(
      ({ id, projectId, keyId, name, project, use }): Action => ({
        id: `cap-${id}`,
        projectId,
        Icon: Ban,
        tone: "danger",
        title: t("{name} reached its cap", { name }),
        body: `${keyId ? `${t("In {project}.", { project })} ` : ""}${t("It used all {credits} for {month}.", { credits: credits(use.cap ?? 0), month: month(now) })} ${t("New requests fail until {date}.", { date: monthDay(use.resetsAt) })}`,
        label: buys ? t("Change cap") : keyId ? t("View key") : t("See limits"),
        href: buys || !keyId ? to(ROUTES.limits) : keyLink(keyId),
      }),
    );
  return [...expiring, ...capped];
}

/** What an old link opens when there is nothing to compare. */
export function OneProject({ state }: { state: DemoState }) {
  const { t, to } = useText();
  const [project] = seenProjects(state);
  const all = projectsOf(state).length === 1;
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Overview")}</h1>
        </div>
      </div>
      <Message
        actions={
          <ButtonLink
            href={to(ROUTES.usage)}
            onClick={() =>
              project &&
              updateDemo((before) => ({ ...before, projectId: project.id }))
            }
            size="lg"
            variant="primary"
          >
            {t("Open usage")}
          </ButtonLink>
        }
        title={t("There is one project to show")}
      >
        {all
          ? t(
              "Overview compares projects, and {organization} has only {project}.",
              {
                organization: organizationOf(state).name,
                project: project?.name ?? "",
              },
            )
          : t("Overview compares projects, and you can see only {project}.", {
              project: project?.name ?? "",
            })}{" "}
        {t("Its Usage page has the same numbers, by key.")}
      </Message>
    </>
  );
}
