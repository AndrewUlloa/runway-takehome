import { expect, test } from "vitest";
import { capUse, NO_ROUTER, requestsOf } from "./console/ledger";
import { loadSample } from "./console/load-sample";
import { DAY_MS } from "./keys";
import { FIRST_PROJECT } from "./projects";
import {
  addRouter,
  deleteRouter,
  NEW_RULES,
  pickModel,
  routerIdError,
  routerIdFrom,
  routersOf,
  SAMPLE_ROUTERS,
  type Wanted,
} from "./routers";
import { emptyState, loadState, STORAGE_KEY } from "./store";

const NOW = new Date(2026, 11, 30, 14, 10).getTime();
const VIDEO: Wanted = { makes: "video", seconds: 5, shape: "16:9, 720p" };
const [preview] = SAMPLE_ROUTERS;

test("a router picks by cost, speed or quality within its limit", () => {
  const pick = pickModel(preview, VIDEO);
  expect(pick).toMatchObject({ model: { id: "gen4.5" }, credits: 60 });
  const four = { ...VIDEO, seconds: 4 };
  expect(pickModel(NEW_RULES, four)).toMatchObject({
    model: { id: "veo3.1_fast" },
    credits: 40,
  });
  expect(pickModel({ ...NEW_RULES, prefer: "quality" }, four)).toMatchObject({
    model: { id: "gen4.5" },
  });
});

test("it says which rule leaves no model", () => {
  const only = { ...preview, mode: "only" as const };
  const long = { ...VIDEO, seconds: 10 };
  expect(
    pickModel({ ...only, models: ["gen4.5", "aleph2"] }, long),
  ).toMatchObject({ over: 60, credits: 120, model: { id: "gen4.5" } });
  expect(pickModel({ ...only, models: ["muse_image"] }, VIDEO)).toEqual({
    over: null,
  });
});

test("an ID is made from the name, and has to be free", () => {
  expect(routerIdFrom("  Aperçu rapide! ")).toBe("apercu-rapide");
  expect(routerIdError("Preview fast", [])).toMatch(/lowercase/);
  expect(routerIdError("a", ["a", "a-2"])).toMatch(/Try a-3\./);
  expect(routerIdError("preview-fast", [])).toBeNull();
});

test("the sample's requests name routers that would allow them", () => {
  const state = loadSample(emptyState(), NOW);
  const requests = requestsOf(state, FIRST_PROJECT, NOW);
  const week = (id: string) =>
    requests.filter(
      ({ configId, sentAt }) => configId === id && sentAt >= NOW - 7 * DAY_MS,
    ).length;
  expect(week("preview-fast")).toBeGreaterThan(100);
  expect(week("final-export")).toBeGreaterThan(20);
  expect(week("thumbnails")).toBe(0);
  console.log(week("preview-fast"), week("final-export"));
  for (const { configId, body, model, cost } of requests) {
    expect("model" in body).toBe(configId === null);
    if (configId === "final-export") expect(model).not.toBe("muse_image");
    if (configId === "preview-fast") expect(cost).toBeLessThanOrEqual(60);
  }
});

test("requests that name a deleted router fail and cost nothing", () => {
  const loaded = loadSample(emptyState(), NOW);
  const deleted = deleteRouter(loaded, FIRST_PROJECT, "preview-fast", NOW);
  const later = NOW + DAY_MS / 24;
  const since = (state: typeof loaded) =>
    requestsOf(state, FIRST_PROJECT, later).filter(
      ({ configId, sentAt }) => configId === "preview-fast" && sentAt > NOW,
    );
  expect(since(loaded).some(({ code }) => code === NO_ROUTER)).toBe(false);
  expect(since(deleted).length).toBe(since(loaded).length);
  expect(
    since(deleted).every(
      ({ code, charged }) => code === NO_ROUTER && charged === 0,
    ),
  ).toBe(true);
  expect(capUse(deleted, FIRST_PROJECT, later).used).toBeLessThan(
    capUse(loaded, FIRST_PROJECT, later).used,
  );
  // The same ID can be used again, and works from then on.
  const again = addRouter(
    deleted,
    FIRST_PROJECT,
    "preview-fast",
    NEW_RULES,
    NOW + 1,
  );
  expect(routersOf(again, FIRST_PROJECT)).toHaveLength(3);
  expect(since(again).some(({ code }) => code === NO_ROUTER)).toBe(false);
});

test("a sample that was loaded earlier gets the routers", () => {
  const { routers: _, ...old } = loadSample(emptyState(), NOW);
  const storage = {
    getItem: (key: string) =>
      key === STORAGE_KEY ? JSON.stringify(old) : null,
    setItem: () => undefined,
  };
  expect(routersOf(loadState(storage), FIRST_PROJECT)).toHaveLength(3);
});
