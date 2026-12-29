import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { codeFor, LANGUAGES } from "./code";
import { createKey, keyNameError } from "./keys";
import { creditCost, type GenerationRequest, validateRequest } from "./request";
import { balance, emptyState, loadState, needsTerms, saveState } from "./store";
import { cancelRun, readTask, type Scenario, startRun } from "./task";

const request: GenerationRequest = {
  model: "aleph2",
  videoUri: "https://example.com/van.mp4",
  promptText: "Cover the van in vines",
};
const CLIP_SECONDS = 3;

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("request", () => {
  it("prices a clip by its length, with a minimum", () => {
    expect(creditCost(CLIP_SECONDS)).toBe(84);
    expect(creditCost(1)).toBe(56);
  });

  it("accepts a valid request and explains each invalid field", () => {
    expect(validateRequest(request, CLIP_SECONDS)).toEqual({});
    expect(validateRequest({ ...request, seed: 0 }, CLIP_SECONDS)).toEqual({});
    expect(
      Object.keys(
        validateRequest({ ...request, promptText: " ", seed: 1.5 }, 31),
      ),
    ).toEqual(["videoUri", "promptText", "seed"]);
    expect(
      validateRequest(
        { ...request, promptText: "a".repeat(1001) },
        CLIP_SECONDS,
      ).promptText,
    ).toContain("1001");
  });
});

describe("keys", () => {
  it("keeps the secret out of the stored record", () => {
    const { key, secret } = createKey(
      { name: " Web ", environment: "development", expiresInDays: 90 },
      [],
      0,
    );
    expect(secret).toMatch(/^key_demo_[0-9a-f]{32}$/);
    expect(JSON.stringify(key)).not.toContain(secret);
    expect(key).toMatchObject({
      name: "Web",
      last4: secret.slice(-4),
      expiresAt: 90 * 24 * 60 * 60 * 1000,
    });
  });

  it("rejects a repeated name only within the same environment", () => {
    const { key } = createKey(
      { name: "Web", environment: "development", expiresInDays: null },
      [],
    );
    expect(keyNameError("web", "development", [key])).toContain("already");
    expect(keyNameError("web", "production", [key])).toBeNull();
    expect(keyNameError("  ", "production", [])).toBe(
      "Enter a name for this key.",
    );
  });
});

describe("tasks", () => {
  const statuses = (scenario: Scenario, times: number[]) => {
    const run = startRun(request, CLIP_SECONDS, scenario, 0);
    return times.map((time) => readTask(run, time).status);
  };

  it("moves through the API's states", () => {
    expect(statuses("success", [0, 2000, 60_000])).toEqual([
      "PENDING",
      "RUNNING",
      "SUCCEEDED",
    ]);
    expect(statuses("throttled", [0, 2000, 6000, 60_000])).toEqual([
      "PENDING",
      "THROTTLED",
      "RUNNING",
      "SUCCEEDED",
    ]);
  });

  it("charges for a moderated prompt and refunds an internal failure", () => {
    expect(
      readTask(startRun(request, CLIP_SECONDS, "moderated", 0), 60_000),
    ).toMatchObject({
      status: "FAILED",
      failureCode: "SAFETY.INPUT.TEXT",
      credits: 84,
    });
    expect(
      readTask(startRun(request, CLIP_SECONDS, "internal", 0), 60_000),
    ).toMatchObject({
      status: "FAILED",
      failureCode: "INTERNAL",
      credits: 0,
    });
  });

  it("cancels an open run but not a finished one", () => {
    const run = startRun(request, CLIP_SECONDS, "success", 0);
    expect(readTask(cancelRun(run, 2000), 60_000)).toMatchObject({
      status: "CANCELLED",
      credits: 0,
      elapsedMs: 2000,
    });
    expect(cancelRun(run, 60_000)).toBe(run);
  });
});

describe("store", () => {
  it("round-trips state and asks for terms until this version is accepted", () => {
    const storage = memoryStorage();
    const state = emptyState();
    expect(needsTerms(state)).toBe(true);
    state.termsAccepted = { version: "old", at: 0 };
    expect(needsTerms(state)).toBe(true);
    state.runs = [startRun(request, CLIP_SECONDS, "success", 0)];
    expect(saveState(storage, state)).toBe(true);
    expect(loadState(storage)).toEqual(state);
  });

  it("recovers from damaged or blocked storage", () => {
    const blocked = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(loadState(blocked)).toEqual(emptyState());
    expect(saveState(blocked, emptyState())).toBe(false);
    for (const saved of ["{", "null", "{}", "[]"]) {
      expect(loadState({ getItem: () => saved, setItem: () => {} })).toEqual(
        emptyState(),
      );
    }
  });

  it("holds credits while a run is open and returns them on a refund", () => {
    const state = {
      ...emptyState(),
      runs: [startRun(request, CLIP_SECONDS, "internal", 0)],
    };
    expect(balance(state, 0)).toEqual({ available: 16, held: 84 });
    expect(balance(state, 60_000)).toEqual({ available: 100, held: 0 });
  });
});

describe("code", () => {
  it("leaves out a seed that wasn't set", () => {
    for (const { id } of LANGUAGES) {
      expect(codeFor(id, request)).not.toContain("seed");
      expect(codeFor(id, { ...request, seed: 0 })).toContain("seed");
    }
  });

  const awkward = `It's "quoted" \\ $HOME \`x\`\nline two \u2028 \u00e9 \ud83c\udf3f`;
  const tricky = { ...request, promptText: awkward, seed: 7 };

  it("passes any prompt through the shell unchanged", () => {
    const script = codeFor("curl", tricky).replace(/^curl/, "print_body");
    const body = execFileSync(
      "bash",
      ["-c", `print_body() { printf '%s' "\${@: -1}"; }\n${script}`],
      { encoding: "utf8" },
    );
    expect(JSON.parse(body)).toEqual(tricky);
  });

  it("writes prompts as valid Python and JavaScript strings", () => {
    const literal = codeFor("python", tricky).match(/prompt_text=(.*),\n/)?.[1];
    const printed = execFileSync(
      "python3",
      ["-c", `import json; print(json.dumps(${literal}))`],
      { encoding: "utf8" },
    );
    expect(JSON.parse(printed)).toBe(awkward);
    expect(codeFor("node", tricky)).toContain(
      `promptText: ${JSON.stringify(awkward).replace("\u2028", "\\u2028")}`,
    );
  });
});
