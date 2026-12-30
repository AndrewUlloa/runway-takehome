import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { codeFor, LANGUAGES } from "./code";
import { createKey, keyNameError } from "./keys";
import { PRESETS, QUICKSTART } from "./presets";
import { creditCost, validateDraft } from "./request";
import {
  balance,
  emptyState,
  loadState,
  MINIMUM_PURCHASE_CREDITS,
  needsTerms,
  saveState,
} from "./store";
import {
  type CreditSource,
  cancelRun,
  readTask,
  type Scenario,
  startRun,
} from "./task";
import { purchaseLimit } from "./tiers";

const [image, edit] = PRESETS.map(({ draft }) => draft);
const request = edit.request;
const start = (scenario: Scenario, source: CreditSource = "trial") =>
  startRun({ draft: edit, source, scenario }, 0);

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("request", () => {
  it("prices the presets, with a minimum for short clips", () => {
    expect(creditCost(image)).toBe(5);
    expect(creditCost(QUICKSTART)).toBe(60);
    expect(creditCost(edit)).toBe(84);
    expect(creditCost({ ...edit, clipSeconds: 1 })).toBe(56);
  });

  it("accepts the presets and explains each invalid field", () => {
    expect(validateDraft(image)).toEqual({});
    expect(validateDraft(QUICKSTART)).toEqual({});
    expect(validateDraft(edit)).toEqual({});
    expect(
      Object.keys(
        validateDraft({
          clipSeconds: 31,
          request: { ...request, promptText: " ", seed: 1.5 },
        }),
      ),
    ).toEqual(["videoUri", "promptText", "seed"]);
    expect(
      validateDraft({
        ...image,
        request: { ...image.request, promptText: "a".repeat(1001) },
      }).promptText,
    ).toContain("1001");
  });
});

describe("keys", () => {
  it("keeps the secret out of the stored record", () => {
    const { key, secret } = createKey(
      { name: " Web ", environment: "development", expiresAt: 90 },
      [],
      0,
    );
    expect(secret).toMatch(/^key_demo_[0-9a-f]{32}$/);
    expect(JSON.stringify(key)).not.toContain(secret);
    expect(key).toMatchObject({
      name: "Web",
      last4: secret.slice(-4),
      expiresAt: 90,
    });
  });

  it("rejects a repeated name only within the same environment", () => {
    const { key } = createKey(
      { name: "Web", environment: "development", expiresAt: null },
      [],
    );
    expect(keyNameError("web", "development", [key])).toContain("already");
    expect(keyNameError("web", "production", [key])).toBeNull();
    expect(keyNameError("  ", "production", [])).toBe(
      "Enter a name so you can tell this key apart later.",
    );
  });
});

describe("tasks", () => {
  const statuses = (scenario: Scenario, times: number[]) => {
    const run = start(scenario);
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
    expect(readTask(start("moderated"), 60_000)).toMatchObject({
      status: "FAILED",
      failureCode: "SAFETY.INPUT.TEXT",
      credits: 84,
    });
    expect(readTask(start("internal"), 60_000)).toMatchObject({
      status: "FAILED",
      failureCode: "INTERNAL",
      credits: 0,
    });
  });

  it("cancels an open run but not a finished one", () => {
    const run = start("success");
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
    state.runs = [start("success")];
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
    const state = { ...emptyState(), runs: [start("internal")] };
    expect(balance(state, 0)).toEqual({ trial: 16, paid: 0 });
    expect(balance(state, 60_000)).toEqual({ trial: 100, paid: 0 });
  });

  it("leaves 11 trial credits after both presets", () => {
    const image = startRun({ draft: PRESETS[0].draft, source: "trial" }, 0);
    const state = { ...emptyState(), runs: [image, start("success")] };
    expect(balance(state, 60_000).trial).toBe(11);
  });

  it("keeps trial and paid credits apart", () => {
    const state = {
      ...emptyState(),
      purchasedCredits: MINIMUM_PURCHASE_CREDITS,
      lastPurchaseAt: null,
      runs: [start("success", "paid")],
    };
    expect(balance(state, 60_000)).toEqual({ trial: 100, paid: 916 });
  });
});

describe("code", () => {
  it("calls the endpoint that matches the model", () => {
    expect(codeFor("typescript", image.request)).toContain(
      "client.textToImage",
    );
    expect(codeFor("python", image.request)).toContain("client.text_to_image");
    expect(codeFor("curl", image.request)).toContain("/v1/text_to_image");
    expect(codeFor("cli", image.request)).toContain("generate text-to-image");
    expect(codeFor("python", QUICKSTART.request)).toContain(
      "client.text_to_video",
    );
    expect(codeFor("cli", request)).toContain("generate video-to-video");
  });

  it("leaves out a seed that wasn't set", () => {
    for (const { id } of LANGUAGES) {
      expect(codeFor(id, request)).not.toContain("seed");
      expect(codeFor(id, { ...request, seed: 0 })).toContain("seed");
    }
  });

  const awkward = `It's "quoted" \\ $HOME \`x\`\nline two \u2028 \u00e9 \ud83c\udf3f`;
  const tricky = { ...request, promptText: awkward, seed: 7 };

  it("passes any prompt through the shell unchanged", () => {
    const script = codeFor("curl", tricky)
      .replace(/^curl/, "print_body")
      .split("\n\ncurl")[0];
    const body = execFileSync(
      "bash",
      ["-c", `print_body() { printf '%s' "\${@: -1}"; }\n${script}`],
      { encoding: "utf8" },
    );
    expect(JSON.parse(body)).toEqual(tricky);
  });

  it("passes any prompt to the CLI unchanged", () => {
    const args = execFileSync(
      "bash",
      ["-c", `runway() { printf '%s\\0' "$@"; }\n${codeFor("cli", tricky)}`],
      { encoding: "utf8" },
    ).split("\0");
    expect(args[args.indexOf("--prompt-text") + 1]).toBe(awkward);
    expect(args.slice(args.indexOf("--seed"))).toEqual([
      "--seed",
      "7",
      "-o",
      "output.mp4",
      "",
    ]);
  });

  it("writes prompts as valid Python and JavaScript strings", () => {
    const literal = codeFor("python", tricky).match(/prompt_text=(.*),\n/)?.[1];
    const printed = execFileSync(
      "python3",
      ["-c", `import json; print(json.dumps(${literal}))`],
      { encoding: "utf8" },
    );
    expect(JSON.parse(printed)).toBe(awkward);
    expect(codeFor("typescript", tricky)).toContain(
      `promptText: ${JSON.stringify(awkward).replace("\u2028", "\\u2028")}`,
    );
  });
});

describe("purchase limit", () => {
  const DAY = 24 * 60 * 60 * 1000;
  const bought = (dollars: number, at: number) => ({
    ...emptyState(),
    purchasedCredits: dollars * 100,
    lastPurchaseAt: at,
  });

  it("frees the whole cap 30 days after the last purchase", () => {
    expect(purchaseLimit(bought(10, 0), 1)).toEqual({
      tier: 1,
      total: 10,
      cap: 100,
      left: 90,
      resetsAt: 30 * DAY,
      next: { at: 30 * DAY, dollars: 10 },
    });
    expect(purchaseLimit(bought(10, 0), 30 * DAY).left).toBe(100);
  });
});
