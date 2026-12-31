import { LANGS, type Lang, LOCALES } from "@repo/shared/content/locales";
import type { PageType } from "@repo/shared/content/page";
import { longDate } from "@repo/shared/content/translate";
import { Button } from "@repo/shared/ui/button";
import { ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  daysOf,
  figuresFor,
  type PageFigures,
  publishedOn,
  RANGES,
  type Range,
} from "../../analytics/figures";
import type { Graph } from "../../analytics/graph";
import { VIEWS, type View } from "../../analytics/views";
import { Callout, Filter } from "./parts";
import { Links, linkCounts, OnePage, Overview, Searches } from "./views";

const ANY = "all";
interface Filters {
  range: Range;
  type: PageType | typeof ANY;
  lang: Lang | typeof ANY;
  /** Links between pages can show only the pages with a problem. */
  toFix: boolean;
}

/** A page that just came out says so. */
function summaryOf({ page }: PageFigures) {
  const published = publishedOn(page);
  return published && daysOf(14).includes(published)
    ? `Published ${longDate(published, "en")}. Numbers settle after about two weeks.`
    : "How one page is doing, and how readers get to and from it.";
}

const TILES = ["a", "b", "c", "d"];

/** As large as the numbers it stands for, so nothing moves when they come. */
const Waiting = ({ view }: { view: View }) => (
  <div className="analytics-waiting" role="status">
    <p className="visually-hidden">Loading the numbers</p>
    <div aria-hidden className="tiles">
      {TILES.map((tile) => (
        <div key={tile}>
          <span className="tile-name" />
          <strong />
          <span className="tile-note" />
        </div>
      ))}
    </div>
    {view === "overview" && <div aria-hidden className="chart-frame" />}
  </div>
);

/** The filters and the page last until the reader leaves the view. */
export function Analytics({ view }: { view: View }) {
  const [graph, setGraph] = useState<Graph | "loading" | "failed">("loading");
  /** One page's address. Undefined until the browser has read its own. The
   * layout hides the view until then where the address has one. */
  const [path, setPath] = useState<string | null>();
  const [filters, setFilters] = useState<Filters>({
    range: 28,
    type: ANY,
    lang: ANY,
    toFix: false,
  });
  const change = (next: Partial<Filters>) =>
    setFilters({ ...filters, ...next });

  const load = useCallback(async () => {
    setGraph("loading");
    try {
      const response = await fetch("/docs-graph.json");
      if (!response.ok) throw new Error(`docs-graph.json: ${response.status}`);
      setGraph(await response.json());
    } catch {
      setGraph("failed");
    }
  }, []);
  useEffect(() => {
    setPath(new URLSearchParams(location.search).get("page"));
    load();
  }, [load]);

  const { range, type, lang, toFix } = filters;
  const language = lang === ANY ? undefined : lang;
  const ready = typeof graph === "object" ? graph : undefined;
  const all = useMemo(
    () => (ready ? figuresFor(ready.pages, range, language) : []),
    [language, range, ready],
  );
  const counts = useMemo(
    () => (ready ? linkCounts(all, ready) : []),
    [all, ready],
  ).filter(({ page }) => type === ANY || page.type === type);
  const figures = all.filter(({ page }) => type === ANY || page.type === type);
  const one = path ? all.find(({ page }) => page.path === path) : undefined;
  const types = new Map(ready?.pages.map((page) => [page.type, page.typeName]));

  return (
    <div className="analytics" data-ready={path !== undefined || undefined}>
      {one && (
        <nav aria-label="Breadcrumbs" className="breadcrumbs">
          <ol>
            <li>
              <a href={VIEWS.overview.path}>Docs analytics</a>
            </li>
            <li aria-current="page">
              <ChevronRight aria-hidden size={16} strokeWidth={1.5} />
              {one.page.title}
            </li>
          </ol>
        </nav>
      )}
      <h1>{one?.page.title ?? VIEWS[view].title}</h1>
      <p className="summary">{one ? summaryOf(one) : VIEWS[view].summary}</p>
      <nav aria-label="Views" className="release-tabs">
        {Object.entries(VIEWS).map(([id, { short, path }]) => (
          <a
            aria-current={id === view ? "page" : undefined}
            href={path}
            key={id}
          >
            {short}
          </a>
        ))}
      </nav>
      <div className="analytics-filters">
        {view === "links" ? (
          <Filter
            label="Pages"
            onChange={(next) => change({ toFix: next === "fix" })}
            options={[
              { value: ANY, label: "All pages" },
              { value: "fix", label: "Pages to fix" },
            ]}
            value={toFix ? "fix" : ANY}
          />
        ) : (
          <Filter
            label="Period"
            onChange={(next) =>
              change({ range: RANGES.find((days) => `${days}` === next) })
            }
            options={RANGES.map((days) => ({
              value: `${days}`,
              label: `Last ${days} days`,
            }))}
            value={`${range}`}
          />
        )}
        {!path && view !== "searches" && (
          <Filter
            label="Page type"
            onChange={(next) => change({ type: next })}
            options={[
              { value: ANY, label: "All page types" },
              ...[...types].map(([value, label]) => ({ value, label })),
            ]}
            value={type}
          />
        )}
        {view !== "links" && (
          <Filter
            label="Language"
            onChange={(next) => change({ lang: next })}
            options={[
              { value: ANY, label: "All languages" },
              ...LANGS.map((value) => ({ value, label: LOCALES[value].name })),
            ]}
            value={lang}
          />
        )}
      </div>
      {graph === "loading" ? (
        <Waiting view={view} />
      ) : graph === "failed" ? (
        <Callout
          text="Nothing is lost. Check your connection, then try again."
          title="The numbers did not load"
          tone="danger"
        >
          <Button onClick={load} size="lg" variant="secondary">
            Try again
          </Button>
        </Callout>
      ) : one ? (
        <OnePage
          all={all}
          graph={graph}
          lang={language}
          one={one}
          range={range}
        />
      ) : path ? (
        <Callout
          text="It may have moved. Pick another page from the overview."
          title="This page is not in the docs"
          tone="info"
        />
      ) : view === "links" ? (
        <Links
          counts={counts}
          onShowAll={() => change({ toFix: false, type: ANY })}
          toFix={toFix}
        />
      ) : view === "searches" ? (
        <Searches
          lang={language}
          range={range}
          searches={graph.searches}
          visits={all}
        />
      ) : (
        <Overview
          counts={counts}
          figures={figures}
          graph={graph}
          lang={language}
          range={range}
        />
      )}
      <p className="analytics-foot">
        Internal. Visits, copies, votes and searches are made-up samples, not
        the visits that this site counts. The pages and the links between them
        are real. Anyone with the address can open this view. A real site would
        ask the team to sign in.
      </p>
    </div>
  );
}
