import { describe, expect, it } from "vitest";
import { capUse, KEY_CAP_REACHED, requestsOf } from "./console/ledger";
import { loadSample } from "./console/load-sample";
import { cappedOf, EXAMPLES, limitsExample, modelUses, setCap } from "./limits";
import { FIRST_PROJECT } from "./projects";
import { emptyState } from "./store";
import { purchaseLimit } from "./tiers";

const NOW = new Date(2026, 11, 29, 14, 10).getTime();
const LATER = NOW + 60 * 60 * 1000;
const account = { project: "Storyboard app" };
const state = loadSample({ ...emptyState(), account }, NOW);
const WEB = { projectId: FIRST_PROJECT, keyId: "sample-production-web" };

describe("key caps", () => {
  it("comes with one on the example", () => {
    expect(capUse(state, FIRST_PROJECT, NOW, "sample-load-test")).toMatchObject(
      { cap: 1000, used: 500, stoppedAt: null },
    );
  });

  it("stops one key and no other", () => {
    const { used } = capUse(state, FIRST_PROJECT, NOW, WEB.keyId);
    const stopped = setCap(state, WEB, used, NOW);
    const late = requestsOf(stopped, FIRST_PROJECT, LATER).filter(
      ({ sentAt }) => sentAt > NOW,
    );
    const web = late.filter(({ keyId }) => keyId === WEB.keyId);
    expect(web.length).toBeGreaterThan(5);
    expect(web.every(({ code }) => code === KEY_CAP_REACHED)).toBe(true);
    expect(
      late.some(({ keyId, charged }) => keyId !== WEB.keyId && charged > 0),
    ).toBe(true);
    expect(capUse(stopped, FIRST_PROJECT, LATER, WEB.keyId).used).toBe(used);
  });

  it("works again after the cap is raised or removed", () => {
    const stopped = setCap(state, WEB, 0, NOW);
    for (const credits of [90_000, null]) {
      const again = setCap(stopped, WEB, credits, NOW + 1);
      expect(
        capUse(again, FIRST_PROJECT, LATER, WEB.keyId).stoppedAt,
      ).toBeNull();
      expect(
        requestsOf(again, FIRST_PROJECT, LATER).some(
          ({ keyId, sentAt, charged }) =>
            keyId === WEB.keyId && sentAt > NOW && charged > 0,
        ),
      ).toBe(true);
    }
  });
});

describe("limits", () => {
  it("counts each model over 24 hours in every project", () => {
    const uses = modelUses(state, NOW);
    const own = requestsOf(state, FIRST_PROJECT, NOW, 2).filter(
      ({ model, sentAt }) =>
        model === "muse_image" && sentAt > NOW - 24 * 60 * 60 * 1000,
    );
    expect(uses.get("muse_image")?.used).toBeGreaterThan(own.length);
  });

  it("lists what has a cap, or every project when nothing does", () => {
    expect(cappedOf(state, NOW).map(({ name }) => name)).toEqual([
      "Storyboard app",
      "Load test",
    ]);
    expect(cappedOf({ ...emptyState(), account }, NOW)).toMatchObject([
      { name: "Storyboard app", use: { cap: null } },
    ]);
  });

  it("puts each example in the tier it is about", () => {
    for (const id of EXAMPLES) {
      const example = limitsExample({ account }, id, NOW);
      expect(purchaseLimit(example.state, NOW).tier).toBe(
        id === "tier-5" ? 5 : 3,
      );
    }
    const { state: five } = limitsExample({ account }, "tier-5", NOW);
    expect(purchaseLimit(five, NOW)).toMatchObject({ left: 0 });
    const { state: key, used } = limitsExample({ account }, "key-reached", NOW);
    expect(cappedOf(key, NOW, used)[1].use.stoppedAt).toBe(NOW);
  });
});
