import { loadSample } from "@repo/shared/sim/console/load-sample";
import { usageOf } from "@repo/shared/sim/console/usage";
import { projectsOf } from "@repo/shared/sim/projects";
import { emptyState } from "@repo/shared/sim/store";
import { describe, expect, it } from "vitest";
import { type Grain, monthsIn, rangeFor, rowsOf, write } from "./model";

const now = new Date(2026, 11, 30, 14, 20).getTime();
const state = loadSample(
  { ...emptyState(), account: { project: "Storyboard app" } },
  now,
);
const projects = projectsOf(state);
const credits = (grain: Grain, project = "all", range = rangeFor("30", now)) =>
  rowsOf(state, projects, { range, grain, project }, now, "").reduce(
    (sum, row) => sum + Number(row.credits),
    0,
  );

describe("exports", () => {
  it("adds up to the Usage page, however the rows are split", () => {
    for (const { id } of projects) {
      const range = rangeFor("30", now);
      const { credits: total } = usageOf(state, id, range, {}, now);
      for (const grain of ["day", "hour", "request"] as const)
        expect(credits(grain, id)).toBeCloseTo(total);
    }
  });

  it("splits a year into months that add up to it", () => {
    const year = rangeFor("12-months", now);
    const months = monthsIn(year);
    expect(months).toHaveLength(12);
    expect(
      months.reduce((sum, range) => sum + credits("day", "all", range), 0),
    ).toBeCloseTo(credits("day", "all", year));
  });

  it("keeps the first days of a file that was made earlier", () => {
    const spec = {
      range: rangeFor("last-month", now),
      grain: "request",
      project: "all",
    } as const;
    const earlier = new Date(2026, 11, 2).getTime();
    const rows = rowsOf(state, projects, spec, now, "");
    expect(rows.length).toBeGreaterThan(0);
    expect(rowsOf(state, projects, spec, earlier, "")).toEqual(rows);
  });

  it("writes one line for each row", () => {
    const rows = rowsOf(
      state,
      projects,
      { range: rangeFor("30", now), grain: "day", project: "all" },
      now,
      "",
    );
    expect(write(rows, "csv").trim().split("\n")).toHaveLength(rows.length + 1);
    const lines = write(rows, "jsonl").trim().split("\n");
    expect(lines).toHaveLength(rows.length);
    expect(JSON.parse(lines[0])).toEqual(rows[0]);
  });
});
