import type { Lang } from "@repo/shared/content/locales";
import { longDate } from "@repo/shared/content/translate";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  ArrowUpRight,
  CircleCheck,
  Clock,
  Code,
  ThumbsDown,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  ASSISTANTS,
  clicksByLink,
  daysOf,
  FEW_AGREED,
  FEW_VISITS,
  LAST_DAY,
  type PageFigures,
  publishedOn,
  type Range,
  reasonsFor,
  searchesAfter,
  searchFigures,
  total,
} from "../../analytics/figures";
import type { Graph, GraphPage } from "../../analytics/graph";
import { needsOf } from "../../analytics/needs";
import { SEARCHES } from "../../analytics/searches";
import { pageView, VIEWS } from "../../analytics/views";
import { Chart } from "./Chart";
import {
  Bars,
  Callout,
  number,
  percent,
  type Row,
  Section,
  Status,
  Table,
  type Tile,
  Tiles,
} from "./parts";

type Figures = readonly PageFigures[];
const FEWEST_LINKS_IN = 2;

const nameOf = (page: GraphPage) => ({
  id: page.path,
  name: <a href={pageView(page.path)}>{page.title}</a>,
  detail: page.typeName,
});

function change(now: number, before: number, range: Range) {
  if (!before) return `In the last ${range} days`;
  const share = Math.round(((now - before) / before) * 100);
  if (share === 0) return `Same as the ${range} days before`;
  return `${Math.abs(share)}% ${share > 0 ? "more" : "less"} than the ${range} days before`;
}

const Nothing = ({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) => (
  <div className="analytics-nothing">
    <CircleCheck aria-hidden size={16} strokeWidth={1.5} />
    <div>
      <p>
        <strong>{title}</strong>
      </p>
      <p>{text}</p>
      {children}
    </div>
  </div>
);

function Visits({ figures, range }: { figures: Figures; range: Range }) {
  const days = daysOf(range);
  const line = (name: string, key: "people" | "agents") => ({
    name,
    values: days.map((_, day) =>
      figures.reduce((sum, { daily }) => sum + daily[day][key], 0),
    ),
  });
  return (
    <Section
      text="In a real site, agents come from server logs, because most don't run scripts."
      title="Visits by day"
    >
      <Chart
        days={days}
        lines={[line("People", "people"), line("Agents", "agents")]}
        title="Visits by day"
      />
    </Section>
  );
}

/** `since` is the day a page came out, when that is inside the range. */
const visitTiles = (figures: Figures, range: Range, since?: string): Tile[] =>
  (["people", "agents"] as const).map((key) => ({
    label: `Visits from ${key}`,
    value: number(total(figures, key)),
    note: since
      ? `Since ${longDate(since, "en")}`
      : change(
          total(figures, key),
          figures.reduce((sum, { before }) => sum + before[key], 0),
          range,
        ),
  }));

/** Something to check first on a page that needs work. */
function LookAt({ item: { page, votes, helpful } }: { item: PageFigures }) {
  const age = Math.round(
    (Date.parse(LAST_DAY) - Date.parse(page.updated)) / 86_400_000,
  );
  const [Icon, words] =
    helpful / votes < 0.8
      ? [ThumbsDown, `${votes - helpful} unhelpful votes`]
      : age > 60
        ? [Clock, `Last updated ${age} days ago`]
        : [Code, "Its first code sample"];
  return (
    <Status Icon={Icon} tone="warning">
      {words}
    </Status>
  );
}

/** Give it every page, because a link can lead to any type. */
export function linkCounts(pages: Figures, graph: Graph) {
  const clicks = clicksByLink(graph.links, pages);
  return pages.map(({ page, people }) => {
    const { path } = page;
    const into = new Set(
      graph.links.flatMap((link) => (link.to === path ? link.from : [])),
    ).size;
    const links = graph.links.filter(({ from }) => from === path);
    const missing = needsOf(page, graph).filter(({ met }) => !met);
    const next = links.filter(({ place }) => place === "related");
    return {
      page,
      into,
      out: new Set(links.map(({ to }) => to)).size,
      missing: missing.map(({ label }) => label),
      followed: people
        ? percent(
            next.reduce((sum, link) => sum + (clicks.get(link) ?? 0), 0),
            people,
          )
        : "0%",
      toFix: into < FEWEST_LINKS_IN || missing.length > 0,
    };
  });
}
export type Count = ReturnType<typeof linkCounts>[number];

function LinkStatus({ into, missing }: Count) {
  if (into === 0) return <Status tone="warning">No page links here</Status>;
  if (into < FEWEST_LINKS_IN)
    return <Status tone="warning">Only one link in</Status>;
  if (missing.length === 0)
    return <Status tone="success">All required links</Status>;
  const words =
    missing.length === 1
      ? `Missing: ${missing[0]}`
      : `${missing.length} required links missing`;
  return <Status tone="danger">{words}</Status>;
}

export function Overview({
  figures,
  counts,
  graph,
  range,
  lang,
}: {
  figures: Figures;
  counts: readonly Count[];
  graph: Graph;
  range: Range;
  lang?: Lang;
}) {
  const withCode = figures.filter(({ copies }) => copies !== undefined);
  const agreed = total(figures, "agreed");
  const hidden = agreed < FEW_AGREED;
  const work = figures
    .filter(({ needsWork }) => needsWork)
    .sort((a, b) => b.people - a.people);
  const missed = searchFigures(graph.searches, range, lang).filter(
    ({ results, times }) => results === 0 && times > 0,
  );
  const few = counts
    .filter(({ into }) => into < FEWEST_LINKS_IN)
    .sort((a, b) => a.into - b.into);
  return (
    <>
      <Tiles
        items={[
          ...visitTiles(figures, range),
          {
            label: "Copied code",
            value: withCode.length
              ? percent(total(withCode, "copies"), total(withCode, "people"))
              : "No code",
            note: "Of visits to pages with code",
          },
          {
            label: "Reached a first result",
            value: hidden
              ? "Not shown"
              : percent(total(figures, "succeeded"), agreed),
            note: hidden
              ? "Too few people to report"
              : "Of people who agreed to tracking",
          },
        ]}
      />
      <Visits figures={figures} range={range} />
      {/* Below the figures, so they stay in place when a filter brings it in. */}
      {hidden && (
        <Callout
          text={`Fewer than ${FEW_AGREED} people agreed to link their docs visits to API calls. The other numbers are complete.`}
          title="First results are hidden for this range"
          tone="info"
        />
      )}
      <Section
        text="Busy pages where few people copy code. Pages are compared with their own type."
        title="Pages that need work"
      >
        {work.length ? (
          <Table
            columns={[
              { label: "Page" },
              { label: "Visits" },
              { label: "Copied code" },
              { label: "Usual for type" },
              { label: "Look at", text: true },
            ]}
            first={3}
            label="Pages that need work"
            rows={work.map((item) => ({
              ...nameOf(item.page),
              cells: [
                number(item.people),
                percent(item.copies ?? 0, item.people),
                percent(item.usualCopies ?? 0, 1),
                <LookAt item={item} key="look" />,
              ],
            }))}
          />
        ) : (
          <Nothing
            text="No busy page falls behind others of its type."
            title="Nothing to fix"
          />
        )}
      </Section>
      <Section title="All pages">
        <Table
          columns={[
            { label: "Page" },
            { label: "People" },
            { label: "Agents" },
            { label: "Copied code" },
            { label: "Helpful" },
          ]}
          first={5}
          label="All pages"
          rows={[...figures]
            .sort((a, b) => b.people - a.people)
            .map(({ page, people, agents, copies, votes, helpful }) => ({
              ...nameOf(page),
              cells: [
                number(people),
                number(agents),
                copies === undefined
                  ? "No code"
                  : people < FEW_VISITS
                    ? "Not yet"
                    : percent(copies, people),
                people < FEW_VISITS || !votes
                  ? "Not yet"
                  : percent(helpful, votes),
              ],
            }))}
        />
      </Section>
      <div className="analytics-pair">
        <Section
          text="People who followed a link from an assistant."
          title="Where AI readers come from"
        >
          <Bars
            items={ASSISTANTS.map((name, index) => ({
              name,
              value: figures.reduce(
                (sum, { assistants }) => sum + assistants[index],
                0,
              ),
            }))}
          />
        </Section>
        <Section
          text="Words people used that found nothing."
          title="Searches with no result"
        >
          {missed.length ? (
            <Bars
              items={missed
                .slice(0, 4)
                .map(({ query, times }) => ({ name: query, value: times }))}
            />
          ) : (
            <Nothing
              text="Every sample search finds a page."
              title="Nothing missing"
            />
          )}
          <a className="analytics-more" href={VIEWS.searches.path}>
            See all searches
          </a>
        </Section>
      </div>
      <Section
        text="A page should have at least two, so readers and assistants can find it."
        title="Pages with few links in"
      >
        {few.length ? (
          <Table
            columns={[
              { label: "Page" },
              { label: "Links in" },
              { label: "Links out" },
              { label: "Look at", text: true },
            ]}
            first={3}
            label="Pages with few links in"
            rows={few.map((count) => ({
              ...nameOf(count.page),
              cells: [
                count.into,
                count.out,
                <LinkStatus key="status" {...count} />,
              ],
            }))}
          />
        ) : (
          <Nothing
            text="Every page has two or more links in."
            title="Nothing to fix"
          />
        )}
        <a className="analytics-more" href={VIEWS.links.path}>
          See all links
        </a>
      </Section>
    </>
  );
}

export function Links({
  counts,
  toFix,
  onShowAll,
}: {
  counts: readonly Count[];
  toFix: boolean;
  onShowAll: () => void;
}) {
  const sorted = [...counts].sort(
    (a, b) => Number(b.toFix) - Number(a.toFix) || a.into - b.into,
  );
  const few = sorted.filter(({ into }) => into < FEWEST_LINKS_IN).length;
  const missing = counts.filter((count) => count.missing.length > 0).length;
  const links = counts.reduce((sum, { out }) => sum + out, 0);
  const rows = sorted.filter((count) => !toFix || count.toFix);
  return (
    <>
      <Tiles
        items={[
          { label: "Pages", value: number(counts.length), note: "In English" },
          {
            label: "Links",
            value: number(links),
            note: `${Math.round(links / Math.max(counts.length, 1))} on a typical page`,
          },
          {
            label: "Fewer than two links in",
            value: number(few),
            note: few ? "Hard to find" : "Every page can be found",
            tone: few ? "warning" : "success",
          },
          {
            label: "Missing required links",
            value: number(missing),
            note: missing ? "Pages to complete" : "Every page is complete",
            tone: missing ? "danger" : "success",
          },
        ]}
      />
      <Section
        text="Links in come from other docs pages. The menu and search are not counted."
        title={toFix ? "Pages to fix" : "All pages"}
      >
        {rows.length ? (
          <Table
            columns={[
              { label: "Page" },
              { label: "Links in" },
              { label: "Links out" },
              { label: "Next step followed" },
              { label: "Status", text: true },
            ]}
            label="Links between pages"
            rows={rows.map((count) => ({
              ...nameOf(count.page),
              cells: [
                count.into,
                count.out,
                count.followed,
                <LinkStatus key="status" {...count} />,
              ],
            }))}
          />
        ) : (
          <Nothing
            text="Every page has two or more links in and all its required links."
            title="Nothing to fix"
          >
            <Button onClick={onShowAll} size="lg" variant="secondary">
              Show all pages
            </Button>
          </Nothing>
        )}
      </Section>
    </>
  );
}

export function Searches({
  searches,
  visits,
  range,
  lang,
}: {
  searches: Graph["searches"];
  visits: Figures;
  range: Range;
  lang?: Lang;
}) {
  const rows = searchFigures(searches, range, lang);
  const add = (list: typeof rows, key: "times" | "opened" | "again") =>
    list.reduce((sum, item) => sum + item[key], 0);
  const found = rows.filter(({ results }) => results > 0);
  const missed = rows.filter(({ results }) => results === 0);
  const times = add(rows, "times");
  const nothing = add(missed, "times");
  const fixes = new Map(SEARCHES.map(({ query, fix }) => [query, fix]));
  return (
    <>
      <Tiles
        items={[
          {
            label: "Searches",
            value: number(times),
            note: `One for every ${number(Math.round(total(visits, "people") / Math.max(times, 1)))} visits`,
          },
          {
            label: "Found nothing",
            value: percent(nothing, times),
            note: `${number(nothing)} searches`,
            tone: nothing ? "warning" : "success",
          },
          {
            label: "Opened a result",
            value: percent(add(found, "opened"), add(found, "times")),
            note: "Of searches with results",
          },
          {
            label: "Searched again",
            value: percent(add(rows, "again"), times),
            note: "Within one minute",
          },
        ]}
      />
      <Section
        text="These sample words find nothing in the docs today. Text that looks like a key or an email address should never be saved."
        title="Found nothing"
      >
        {missed.length ? (
          <Table
            columns={[
              { label: "Search" },
              { label: "Times" },
              { label: "Closest page", text: true },
              { label: "Suggested fix", text: true },
            ]}
            first={5}
            label="Searches that found nothing"
            rows={missed.map(({ query, times, closest }) => ({
              id: query,
              name: query,
              cells: [number(times), closest ?? "None", fixes.get(query)],
            }))}
          />
        ) : (
          <Nothing
            text="New searches with no result will appear here."
            title="Every search found something"
          />
        )}
      </Section>
      <Section title="Searched most">
        <Table
          columns={[
            { label: "Search" },
            { label: "Times" },
            { label: "First result", text: true },
            { label: "Opened a result", text: true },
          ]}
          first={5}
          label="Searched most"
          rows={found.map(({ query, times, opened, first }) => ({
            id: query,
            name: query,
            cells: [number(times), first, percent(opened, times)],
          }))}
        />
      </Section>
    </>
  );
}

export function OnePage({
  one,
  all,
  graph,
  range,
  lang,
}: {
  one: PageFigures;
  all: Figures;
  graph: Graph;
  range: Range;
  lang?: Lang;
}) {
  const { page, people, copies, votes, helpful, usualCopies } = one;
  const early = people < FEW_VISITS;
  const searched = searchesAfter(
    one,
    all,
    searchFigures(graph.searches, range, lang),
  );
  const published = publishedOn(page);
  const needs = needsOf(page, graph);
  const left = `Needs ${FEW_VISITS - people} more visits`;
  const unhelpful = votes - helpful;
  return (
    <>
      {early && (
        <Callout
          text={`Shares appear after ${FEW_VISITS} visits. Totals and links are already correct.`}
          title="Not enough visits yet"
          tone="info"
        />
      )}
      <Tiles
        items={[
          ...visitTiles(
            [one],
            range,
            published && published >= daysOf(range)[0] ? published : undefined,
          ),
          {
            label: "Copied code",
            value:
              copies === undefined
                ? "No code"
                : early
                  ? "Not yet"
                  : percent(copies, people),
            note:
              copies === undefined
                ? "This page has no samples"
                : early
                  ? left
                  : usualCopies === undefined
                    ? "Of visits"
                    : `Usual for this type is ${percent(usualCopies, 1)}`,
            tone: one.needsWork ? "warning" : undefined,
          },
          {
            label: "Found it helpful",
            value: early || !votes ? "Not yet" : percent(helpful, votes),
            note:
              early || !votes
                ? `${votes} ${votes === 1 ? "vote" : "votes"} so far`
                : `${helpful} of ${votes} votes`,
          },
        ]}
      />
      <p className="analytics-open">
        <span>
          {page.typeName}.{" "}
          {published
            ? `Published ${longDate(published, "en")}.`
            : `Updated ${longDate(page.updated, "en")}.`}
        </span>
        <ButtonLink href={page.path} variant="ghost">
          Open the page
          <ArrowUpRight aria-hidden size={16} strokeWidth={1.5} />
        </ButtonLink>
      </p>
      {!early && <Visits figures={[one]} range={range} />}
      <Section
        text="Where readers arrive from inside the docs, and where they go next."
        title="Links to and from this page"
      >
        <div className="analytics-pair">
          <Side all={all} end="from" graph={graph} path={page.path} />
          <Side all={all} end="to" graph={graph} path={page.path} />
        </div>
      </Section>
      {needs.length > 0 && (
        <Section title={`Links every ${page.typeName.toLowerCase()} needs`}>
          <ul className="analytics-needs">
            {needs.map(({ label, met }) => (
              <li key={label}>
                <Status tone={met ? "success" : "warning"}>
                  {met ? label : `${label}, missing`}
                </Status>
              </li>
            ))}
          </ul>
        </Section>
      )}
      {!early && (
        <div className="analytics-pair">
          <Section
            text={`${unhelpful} unhelpful ${unhelpful === 1 ? "vote" : "votes"} with a reason.`}
            title="Why it did not help"
          >
            <Bars items={reasonsFor(one).filter(({ value }) => value > 0)} />
          </Section>
          <Section
            text="What readers looked for next."
            title="Searched after this page"
          >
            {searched.length ? (
              <Bars items={searched} />
            ) : (
              <Nothing
                text="Nobody searched after this page in this period."
                title="No searches"
              />
            )}
          </Section>
        </div>
      )}
    </>
  );
}

/** The pages at the other end of the links in or out. */
function Side({
  end,
  path,
  graph,
  all,
}: {
  end: "from" | "to";
  path: string;
  graph: Graph;
  all: Figures;
}) {
  const byPath = new Map(all.map((item) => [item.page.path, item]));
  const clicks = clicksByLink(graph.links, all);
  const found = new Map<string, { places: string[]; clicks: number }>();
  for (const link of graph.links) {
    if (link[end === "from" ? "to" : "from"] !== path) continue;
    const item = found.get(link[end]) ?? { places: [], clicks: 0 };
    item.places.push(link.place === "related" ? "Related" : "Text");
    item.clicks += clicks.get(link) ?? 0;
    found.set(link[end], item);
  }
  const rows = [...found]
    .sort(([, a], [, b]) => b.clicks - a.clicks)
    .flatMap(([to, { places, clicks }]): Row[] => {
      const page = byPath.get(to)?.page;
      return page
        ? [
            {
              ...nameOf(page),
              detail: places.join(", "),
              cells: [number(clicks)],
            },
          ]
        : [];
    });
  const title = end === "from" ? "Links in" : "Links out";
  const many = rows.length !== 1;
  const count =
    end === "from"
      ? `${rows.length} ${many ? "pages link" : "page links"} here.`
      : `Links to ${rows.length} ${many ? "pages" : "page"}.`;
  return (
    <div className="analytics-side">
      <h3>{title}</h3>
      <p className="analytics-hint">
        {count}
        {rows.length > 0 && " Times followed."}
      </p>
      {rows.length > 0 && (
        <Table
          columns={[{ label: "Page" }, { label: "Times followed" }]}
          first={4}
          label={title}
          plain
          rows={rows}
        />
      )}
    </div>
  );
}
