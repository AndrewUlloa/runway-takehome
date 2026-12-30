import { describe, expect, it } from "vitest";
import { FIRST_PROJECT } from "../projects";
import { emptyState } from "../store";
import { requestsOf } from "./ledger";
import { loadSample } from "./load-sample";
import {
  crowdedBy,
  DAYS_FOR,
  figuresOf,
  isSlow,
  joinEmpty,
  makingOf,
  performanceExample,
  QUEUE_MS,
  queueMinutes,
  queueOf,
  SPANS,
  slicesOf,
  startOf,
  usualOf,
  waitOf,
} from "./performance";

const NOW = new Date(2026, 11, 29, 14, 10).getTime();
const account = { project: "Storyboard app" };
const state = loadSample({ ...emptyState(), account }, NOW);
const video = requestsOf(state, FIRST_PROJECT, NOW, 61).filter(
  ({ model }) => model === "gen4.5",
);
const since = (span: (typeof SPANS)[number], list = video) =>
  list.filter(({ sentAt }) => sentAt >= startOf(span, NOW));

describe("performance", () => {
  it("splits each time into waiting and making", () => {
    for (const one of since("day")) {
      expect(waitOf(one)).toBe(waitOf(one));
      expect(waitOf(one) + makingOf(one)).toBeCloseTo(one.tookMs);
    }
  });

  it("draws a day of the example, with a gap at night", () => {
    const day = figuresOf(since("day"));
    expect(day.finished).toBeGreaterThanOrEqual(20);
    expect(isSlow(day.typical, usualOf(video, "day", NOW))).toBe(false);
    const slices = slicesOf(video, "day", NOW);
    expect(slices).toHaveLength(13);
    expect(slices.some(({ making }) => making === null)).toBe(true);
  });

  it("follows the queue as requests leave it", () => {
    const { change, state, projectId } = performanceExample(
      { account },
      "queue",
      NOW,
    );
    const at = (now: number) =>
      queueOf(
        change(requestsOf(state, projectId, now, 9), now).filter(
          ({ keyId, model }) =>
            keyId === "sample-production-web" && model === "gen4.5",
        ),
        now,
      );
    const { left, waiting } = at(NOW);
    expect(left.length).toBeGreaterThan(20);
    expect(waiting).toBeGreaterThan(0);
    for (const one of left) {
      expect(one.at).toBeGreaterThan(NOW - QUEUE_MS);
      expect(one.at).toBeLessThanOrEqual(NOW);
    }
    // A minute later, the same requests are still there, with new ones after.
    const later = at(NOW + 60_000).left;
    expect(later).toEqual(expect.arrayContaining(left.slice(-10)));
    expect(later.at(-1)?.at).toBeGreaterThan(NOW);
    const minutes = queueMinutes(left, NOW);
    expect(minutes).toHaveLength(10);
    expect(minutes.reduce((sum, { requests }) => sum + requests, 0)).toBe(
      left.length,
    );
  });

  it("joins the slices of a quiet night", () => {
    const slice = { from: 0, to: 1, making: null, waiting: null, atOnce: 0 };
    const made = { ...slice, from: 2, to: 3, making: 1, waiting: 1 };
    expect(joinEmpty([slice, { ...slice, from: 1, to: 2 }, made])).toEqual([
      { ...slice, to: 2 },
      made,
    ]);
  });

  it("covers every span without holes", () => {
    for (const span of SPANS) {
      const slices = slicesOf(video, span, NOW);
      expect(slices[0].from).toBe(startOf(span, NOW));
      expect(slices.at(-1)?.to).toBe(NOW);
      for (const [index, slice] of slices.slice(1).entries())
        expect(slice.from).toBe(slices[index].to);
      expect(DAYS_FOR[span]).toBeGreaterThan(0);
    }
  });

  it("has no typical time for a few requests", () => {
    expect(figuresOf(since("day").slice(0, 4))).toMatchObject({
      typical: null,
      waiting: null,
    });
    expect(crowdedBy(video, 5, NOW)).toBeNull();
  });

  it("tells a full queue from a slow model", () => {
    const seen = (id: "queue" | "incident") => {
      const example = performanceExample({ account }, id, NOW);
      return example
        .change(requestsOf(example.state, FIRST_PROJECT, NOW, 9), NOW)
        .filter(({ model }) => model === "gen4.5");
    };
    const queue = seen("queue");
    const incident = seen("incident");
    for (const list of [queue, incident]) {
      const { typical } = figuresOf(since("hour", list));
      expect(isSlow(typical, usualOf(list, "hour", NOW))).toBe(true);
      for (const { atOnce } of slicesOf(list, "hour", NOW))
        expect(atOnce).toBeLessThanOrEqual(5);
    }
    expect(crowdedBy(queue, 5, NOW)).toBe("sample-production-web");
    expect(crowdedBy(incident, 5, NOW)).toBeNull();
  });
});
