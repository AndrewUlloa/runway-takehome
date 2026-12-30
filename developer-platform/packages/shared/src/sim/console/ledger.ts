// Every request the console knows about. Home, Usage, Requests, the balance and
// the download all read this one list, so their figures can't disagree.
// Nothing here is saved. The sample's requests come from a seed, and the
// visitor's come from their own simulated runs.

import type { Cap } from "../keys";
import { QUICKSTART } from "../presets";
import { FIRST_PROJECT, keysOf } from "../projects";
import { creditCost, type Draft, type GenerationRequest } from "../request";
import { routerExisted } from "../routers";
import { settingsOf } from "../settings";
import type { DemoState } from "../store";
import { type Run, readTask } from "../task";
import { idFrom, randomFrom } from "./random";
import { SAMPLE_KEYS, type SampleKey } from "./sample";

export const CONSOLE_MODELS = {
  "gen4.5": { name: "Gen-4.5", kind: "Video", size: "720p", perSecond: 12 },
  // The next three come only from comparing models in the playground.
  kling_4: { name: "Kling 4.0", kind: "Video", size: "720p", perSecond: 15.7 },
  seedance2_6: {
    name: "Seedance 2.6",
    kind: "Video",
    size: "720p",
    perSecond: 32,
  },
  seedance2_5: {
    name: "Seedance 2.5",
    kind: "Video",
    size: "720p",
    perSecond: 30,
  },
  aleph2: {
    name: "Aleph 2.0",
    kind: "Video editing",
    size: null,
    perSecond: 28,
  },
  muse_image: {
    name: "Muse Image",
    kind: "Image",
    size: "1080p",
    perSecond: null,
  },
  gen4_image: {
    name: "Gen-4 Image",
    kind: "Image",
    size: "720p",
    perSecond: null,
  },
} as const;
export type ConsoleModel = keyof typeof CONSOLE_MODELS;

/** Runs from the playground don't use a key. */
export const PLAYGROUND = "playground";

export type RequestStatus =
  | "running"
  | "queued"
  | "succeeded"
  | "failed"
  | "refused"
  | "cancelled";

type Outcome = Exclude<RequestStatus, "running" | "queued">;

export interface Entry {
  id: string;
  projectId: string;
  keyId: string;
  model: ConsoleModel;
  seconds: number | null;
  tag: string | null;
  /** The router that picked the model, if the request named one. */
  configId: string | null;
  body: Record<string, unknown>;
  sentAt: number;
  /** From sent to finished. */
  tookMs: number;
  /** The start of `tookMs`, while it waited behind other requests. */
  waitedMs: number;
  outcome: Outcome;
  code: string | null;
  /** What it costs when it finishes. */
  cost: number;
  /** What it was charged in the end. */
  charged: number;
  /** Paid with playground trial credits, which aren't part of usage. */
  trial: boolean;
}

export interface ApiRequest extends Entry {
  status: RequestStatus;
  elapsedMs: number;
  /** What it was charged, or what it will cost if it finishes. */
  credits: number;
}

export const isOpen = ({ status }: ApiRequest) =>
  status === "running" || status === "queued";

/** An entry as it stands at one moment. */
export function readEntry(entry: Entry, now: number): ApiRequest {
  const elapsedMs = Math.max(0, Math.min(now - entry.sentAt, entry.tookMs));
  if (elapsedMs >= entry.tookMs)
    return {
      ...entry,
      status: entry.outcome,
      elapsedMs,
      credits: entry.charged,
    };
  const status = elapsedMs < entry.waitedMs ? "queued" : "running";
  return { ...entry, status, elapsedMs, credits: entry.cost };
}

const PROMPTS = {
  video: [
    "Slow push in on a lighthouse at dusk",
    "A paper boat drifts down a rainy street, seen from above",
    "Steam rises from a cup of coffee by a train window",
    "A drone shot over terraced fields at first light",
    "A red kite climbs over a windy beach",
  ],
  edit: [
    "Change the season to winter and keep the camera move",
    "Replace the red car with a blue bicycle",
    "Make it early evening with warm shop lights",
  ],
  image: [
    "A ceramic lamp on a linen background, soft daylight",
    "A storyboard frame of two people crossing a bridge at night",
    "A pair of trail shoes on wet rock, close up",
    "A quiet kitchen with morning light and a blue kettle",
  ],
  person: "A well-known politician waves from a balcony at dusk",
  violence: "Two armies clash at the gates of a castle",
};

/** The position that a roll from 0 to the sum of the weights lands on, or -1
 * past the end. */
function land(weights: readonly number[], roll: number) {
  let left = roll;
  for (const [index, weight] of weights.entries()) {
    left -= weight;
    if (left < 0) return index;
  }
  return -1;
}

const pick = <Value>(list: readonly Value[], random: () => number) =>
  list[Math.floor(random() * list.length)];

function bodyOf(
  model: ConsoleModel,
  seconds: number | null,
  promptText: string,
  configId: string | null,
): Record<string, unknown> {
  if (configId)
    return {
      configId,
      input:
        model === "aleph2"
          ? { videoUri: "https://example.com/take-4.mp4", promptText }
          : model === "muse_image"
            ? { promptText, aspectRatio: "16:9" }
            : { promptText, aspectRatio: "16:9", duration: seconds },
    };
  if (model === "muse_image") return { model, promptText, ratio: "1920:1080" };
  if (model === "aleph2")
    return { model, videoUri: "https://example.com/take-4.mp4", promptText };
  return { model, promptText, ratio: "1280:720", duration: seconds };
}

/** The sample's routers, and which requests name them. */
function routerFor(keyId: string, model: ConsoleModel, cost: number) {
  if (keyId === "sample-render-worker" && model !== "muse_image")
    return "final-export";
  const previews =
    keyId === "sample-production-web" || keyId === "sample-mobile-app";
  return previews && model !== "aleph2" && cost <= 60 ? "preview-fast" : null;
}

interface Draw {
  id?: string;
  model: ConsoleModel;
  seconds?: number;
  cost: number;
  sentAt: number;
  kind?:
    | "refusedInput"
    | "refusedOutput"
    | "badOutput"
    | "cancelled"
    | "unpaid";
  tag?: string | null;
  tookMs?: number;
}

/** Turns a size and a time into a full request. */
function draw(key: SampleKey, random: () => number, want: Draw): Entry {
  const { model, kind, cost } = want;
  const seconds = want.seconds ?? null;
  const usual =
    model === "muse_image"
      ? 4000 + random() * 4000
      : model === "aleph2"
        ? 52_000 + random() * 34_000
        : (33 + random() * 16) * 1000 * ((seconds ?? 5) / 5) ** 0.5;
  const took = {
    refusedInput: 2000,
    refusedOutput: 43_000,
    badOutput: 38_000,
    cancelled: 12_000,
    unpaid: 0,
  };
  const outcome: Outcome =
    kind === "refusedInput" || kind === "refusedOutput"
      ? "refused"
      : kind === "badOutput" || kind === "unpaid"
        ? "failed"
        : kind === "cancelled"
          ? "cancelled"
          : "succeeded";
  const codes = {
    refusedInput: "SAFETY.INPUT.TEXT",
    refusedOutput: "SAFETY.OUTPUT.VIDEO",
    badOutput: "INTERNAL.BAD_OUTPUT.01",
    cancelled: null,
    unpaid: "402 out_of_credits",
  };
  const prompt =
    kind === "refusedInput"
      ? PROMPTS.person
      : kind === "refusedOutput"
        ? PROMPTS.violence
        : pick(
            model === "aleph2"
              ? PROMPTS.edit
              : model === "muse_image"
                ? PROMPTS.image
                : PROMPTS.video,
            random,
          );
  let tag = want.tag;
  if (tag === undefined) {
    const shares = key.tags.map(([, share]) => share);
    tag = key.tags[land(shares, random())]?.[0] ?? null;
  }
  const returned =
    kind === "refusedOutput" || kind === "badOutput" || kind === "unpaid";
  // The ones with their own ID are in the design, which shows their model.
  const configId = want.id ? null : routerFor(key.id, model, cost);
  return {
    id: want.id ?? idFrom(random),
    projectId: key.projectId,
    keyId: key.id,
    model,
    seconds,
    tag,
    configId,
    body: bodyOf(model, seconds, prompt, configId),
    sentAt: Math.round(want.sentAt),
    tookMs: want.tookMs ?? Math.round(kind ? took[kind] : usual),
    waitedMs: 0,
    outcome,
    code: kind ? codes[kind] : null,
    cost,
    charged: returned ? 0 : cost,
    trial: false,
  };
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

/** The requests around the moment the sample is loaded, newest first. They are
 * the ones in the design. */
const RECENT: readonly (Omit<Draw, "sentAt" | "id"> & {
  key: string;
  ago: number;
  id?: readonly [string, string];
})[] = [
  {
    key: "sample-render-worker",
    model: "gen4.5",
    seconds: 5,
    cost: 60,
    ago: 14 * SECOND,
    tookMs: 41_000,
  },
  {
    key: "sample-production-web",
    model: "gen4.5",
    seconds: 5,
    cost: 60,
    ago: 35 * SECOND,
    tookMs: 52_000,
  },
  {
    key: "sample-production-web",
    model: "aleph2",
    seconds: 5,
    cost: 140,
    ago: 53 * SECOND,
    tookMs: 78_000,
  },
  {
    key: "sample-production-web",
    model: "muse_image",
    cost: 1,
    ago: 3 * MINUTE,
    tookMs: 6000,
  },
  {
    key: "sample-render-worker",
    model: "gen4.5",
    seconds: 5,
    cost: 60,
    ago: 265 * SECOND,
    kind: "refusedInput",
    tag: "customer-1182",
    id: ["81c0", "e27a"],
  },
  {
    key: "sample-production-web",
    model: "muse_image",
    cost: 1,
    ago: 397 * SECOND,
    tookMs: 5000,
  },
  {
    key: "sample-production-web",
    model: "muse_image",
    cost: 1,
    ago: 435 * SECOND,
    tookMs: 6000,
  },
  {
    key: "sample-production-web",
    model: "aleph2",
    seconds: 5,
    cost: 140,
    ago: 713 * SECOND,
    tookMs: 72_000,
  },
  {
    key: "sample-mobile-app",
    model: "gen4.5",
    seconds: 5,
    cost: 60,
    ago: 788 * SECOND,
    kind: "badOutput",
    tag: null,
    id: ["a45e", "17c2"],
  },
  {
    key: "sample-render-worker",
    model: "gen4.5",
    seconds: 5,
    cost: 60,
    ago: 96 * MINUTE,
    kind: "refusedOutput",
    tag: "customer-1182",
    id: ["3d7f", "90b4"],
  },
];

const byKey = new Map(SAMPLE_KEYS.map((key) => [key.id, key]));

function recent(at: number): Entry[] {
  return RECENT.map(({ key, ago, id, ...want }, index) => {
    const random = randomFrom(`recent ${index}`);
    const from = byKey.get(key) as SampleKey;
    return draw(from, random, {
      ...want,
      id: id && idFrom(random, ...id),
      sentAt: at - ago,
    });
  });
}

const midnight = (time: number) => new Date(time).setHours(0, 0, 0, 0);

/** Midnight, a number of days later. Days with 23 or 25 hours count as one. */
export const addDays = (time: number, days: number) => {
  const date = new Date(time);
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + days,
  ).getTime();
};

/** Usage counts requests up to the last full hour. */
export const lastUpdate = (now: number) => new Date(now).setMinutes(0, 0, 0);

/** The day that the last figure in each key's list belongs to. Early in the
 * morning today has hardly begun, so the list ends with yesterday. */
const FULL_FROM = 8;
const lastDay = (at: number) =>
  new Date(at).getHours() >= FULL_FROM ? midnight(at) : addDays(at, -1);

interface Split {
  total: number;
  video: number;
  edit: number;
}

const splits = new Map<string, Split[]>();

/** A key's credits on each day of one block of 30 days, by model. Block 0 is
 * the last 30 days, and each older block follows the key's growth. */
function blockOf(key: SampleKey, block: number): Split[] {
  const name = `${key.id} ${block}`;
  const known = splits.get(name);
  if (known) return known;

  const base = key.daily.reduce((sum, day) => sum + day, 0);
  const total =
    key.exact?.[block]?.total ?? Math.round(base / key.growth ** block);
  const video = key.exact?.[block]?.video ?? total * key.mix.video;
  const edit = key.exact?.[block]?.edit ?? total * key.mix.edit;
  let shape = 0;
  let spent = 0;
  let videoDone = 0;
  let editDone = 0;
  const days = key.daily.map((day): Split => {
    shape += day;
    const part = base ? shape / base : 0;
    const today = block === 0 ? day : Math.round(total * part) - spent;
    spent += today;
    // Aleph 2.0 costs 28 a second and at least 56. Gen-4.5 costs 12 a second
    // and at least 24. Muse Image costs 1, so it takes what is left.
    const editToday = whole(edit * part - editDone, 28, 56, today);
    editDone += editToday;
    const videoToday = whole(
      video * part - videoDone,
      12,
      24,
      today - editToday,
    );
    videoDone += videoToday;
    return { total: today, video: videoToday, edit: editToday };
  });
  splits.set(name, days);
  return days;
}

/** The nearest whole number of seconds that a model can be charged for. */
function whole(wanted: number, unit: number, least: number, room: number) {
  let amount = Math.round(wanted / unit) * unit;
  while (amount > room) amount -= unit;
  return amount < least ? 0 : amount;
}

/** Breaks credits into requests, most of them five seconds long. */
function sizes(credits: number, perSecond: number, least: number) {
  const usual = perSecond * 5;
  const list = Array<number>(Math.floor(credits / usual)).fill(usual);
  const rest = credits % usual;
  if (rest === 0) return list;
  if (rest >= least) return [...list, rest];
  // One second is too short to send, so it goes to the last request.
  list[list.length - 1] += rest;
  return list;
}

/** More requests in the working day than at night. */
const HOURS = [
  2, 1, 1, 1, 1, 2, 3, 5, 8, 10, 11, 11, 9, 10, 11, 11, 10, 9, 7, 6, 5, 4, 3, 2,
];

/** The weight of each hour that the last day runs on after midnight. */
const NIGHT = 5;

function timeIn(day: number, end: number, random: () => number) {
  const hours = Math.max(1, Math.ceil((end - day) / HOUR));
  // Past midnight every hour gets a fair share, so a page opened then doesn't
  // look as if a busy key had stopped.
  const open = Array.from({ length: hours }, (_, hour) =>
    hour < 24 ? HOURS[hour] : NIGHT,
  );
  const all = open.reduce((sum, weight) => sum + weight, 0);
  const hour = land(open, random() * all);
  return Math.min(day + (Math.max(0, hour) + random()) * HOUR, end - SECOND);
}

/** One key's requests on one day. `ago` counts back from the last day. */
function requestsOn(key: SampleKey, at: number, ago: number, own: Entry[]) {
  const day = addDays(lastDay(at), -ago);
  // Early in the morning the last day runs on until now, so the hours since
  // midnight have requests too.
  const end =
    ago === 0 ? lastUpdate(at) : Math.min(addDays(day, 1), lastUpdate(at));
  const block = Math.floor(ago / 30);
  const split = blockOf(key, block)[29 - (ago % 30)];
  const made = own.filter(
    ({ keyId, sentAt }) => keyId === key.id && sentAt >= day && sentAt < end,
  );
  const spent = (model: ConsoleModel) =>
    made.reduce((sum, one) => sum + (one.model === model ? one.charged : 0), 0);
  const edit = whole(split.edit - spent("aleph2"), 28, 56, split.total);
  const video = whole(split.video - spent("gen4.5"), 12, 24, split.total);
  const images =
    split.total -
    edit -
    video -
    made.reduce((sum, one) => sum + one.charged, 0);

  const date = new Date(day);
  const random = randomFrom(
    `${key.id} ${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
  );
  const list: Entry[] = [];
  const add = (want: Omit<Draw, "sentAt">) =>
    list.push(draw(key, random, { ...want, sentAt: timeIn(day, end, random) }));
  for (const cost of sizes(edit, 28, 56))
    add({ model: "aleph2", seconds: cost / 28, cost });
  for (const cost of sizes(video, 12, 24)) {
    const roll = random();
    const size = { model: "gen4.5" as const, seconds: cost / 12, cost };
    add({
      ...size,
      kind:
        roll < 0.02 ? "refusedInput" : roll < 0.035 ? "cancelled" : undefined,
    });
    // These cost nothing, so they come on top.
    const extra = random();
    if (extra < 0.04) add({ ...size, kind: "badOutput" });
    else if (extra < 0.05) add({ ...size, kind: "refusedOutput" });
  }
  for (let left = images; left > 0; left--)
    add({ model: "muse_image", cost: 1 });
  return list;
}

/** Between the last full hour and the requests in the design. */
function sinceHour(at: number): Entry[] {
  const list: Entry[] = [];
  const random = randomFrom(`hour ${lastUpdate(at)}`);
  for (
    let time = lastUpdate(at) + (1 + random() * 3) * MINUTE;
    time < at - 15 * MINUTE;
    time += (1 + random() * 3) * MINUTE
  )
    list.push(live(random, time));
  return list;
}

/** One request like those that keep arriving. Most are images, so the balance
 * goes down slowly. */
function live(random: () => number, sentAt: number) {
  const roll = random();
  const key = SAMPLE_KEYS[roll < 0.64 ? 0 : roll < 0.9 ? 1 : 2];
  const size = random();
  return draw(
    key,
    random,
    size < 0.88
      ? { model: "muse_image", cost: 1, sentAt }
      : size < 0.98
        ? { model: "gen4.5", seconds: 5, cost: 60, sentAt }
        : { model: "aleph2", seconds: 5, cost: 140, sentAt },
  );
}

/** New requests stop after this, in case a page stays open all day. */
const LIVE_MS = 3 * HOUR;
const streams = new Map<number, Entry[]>();

/** Requests that arrive after the sample was loaded, oldest first. */
function stream(at: number): Entry[] {
  const known = streams.get(at);
  if (known) return known;
  const random = randomFrom(`stream ${at}`);
  const list: Entry[] = [];
  for (
    let time = at + 22 * SECOND;
    time < at + LIVE_MS;
    time += (25 + random() * 45) * SECOND
  )
    list.push(live(random, time));
  streams.clear();
  streams.set(at, list);
  return list;
}

/** Leaves out what a key couldn't have sent. */
function allowed({ keys }: DemoState) {
  const stops = new Map(
    keys.map(({ id, disabledAt, expiresAt, rotation }) => [
      id,
      Math.min(
        disabledAt ?? Infinity,
        expiresAt ?? Infinity,
        // Nothing can use a new key that nobody copied.
        rotation?.copiedAt === null ? rotation.until : Infinity,
      ),
    ]),
  );
  return (entry: Entry) => entry.sentAt < (stops.get(entry.keyId) ?? Infinity);
}

/** Fails what names a router that was deleted by then. */
function routed(state: DemoState) {
  return (entry: Entry) =>
    entry.configId === null ||
    routerExisted(state, entry.projectId, entry.configId, entry.sentAt)
      ? entry
      : unpaid(entry, NO_ROUTER);
}

/** From Runway's API reference. */
export const NO_ROUTER = "404 router_config_not_found";
export const OUT_OF_CREDITS = "402 out_of_credits";
export const CAP_REACHED = "402 project_cap_reached";
export const KEY_CAP_REACHED = "402 key_cap_reached";

const unpaid = (entry: Entry, code: string): Entry => ({
  ...entry,
  outcome: "failed",
  code,
  tookMs: 0,
  waitedMs: 0,
  charged: 0,
});

/** Midnight at the start of the month, or of a later one. */
export const monthOf = (time: number, later = 0) => {
  const date = new Date(time);
  return new Date(date.getFullYear(), date.getMonth() + later, 1).getTime();
};

/** Counts what a project or a key uses in a month, and says when its cap stops
 * it. */
class Meter {
  used = 0;
  cap: number | null = null;
  stoppedAt: number | null = null;
  private month = 0;
  private next = 0;

  constructor(
    /** New caps and the visitor's own runs, oldest first. */
    private readonly events: readonly {
      at: number;
      cap?: number | null;
      credits?: number;
    }[],
  ) {}

  copy() {
    return Object.assign(new Meter(this.events), this);
  }

  advance(time: number) {
    while (this.events[this.next]?.at <= time) {
      const { at, cap, credits = 0 } = this.events[this.next++];
      this.roll(at);
      if (cap !== undefined) {
        this.cap = cap;
        this.stoppedAt = null;
      }
      this.add(at, credits);
    }
    this.roll(time);
  }

  /** False when the cap stops the request. Once one doesn't fit, everything
   * stays stopped until the cap changes or the next month starts. */
  allows({ sentAt, charged }: Entry) {
    this.advance(sentAt);
    if (this.stoppedAt !== null) return false;
    if (this.cap === null || this.used + charged <= this.cap) return true;
    this.stoppedAt = sentAt;
    return false;
  }

  add(at: number, credits: number) {
    this.used += credits;
    if (this.cap !== null && this.used >= this.cap) this.stoppedAt ??= at;
  }

  private roll(time: number) {
    const month = monthOf(time);
    if (month === this.month) return;
    this.month = month;
    this.used = 0;
    this.stoppedAt = null;
    this.add(month, 0);
  }
}

/** How far back a cap can matter: to the start of the month in which the
 * visitor first changed it, or of this month. */
const MAX_CAPPED_DAYS = 62;
function cappedDays(at: number, caps: readonly Cap[]) {
  const changed = caps.find((cap) => cap.at > 0)?.at ?? at;
  const from = monthOf(Math.min(changed, at));
  return Math.min(MAX_CAPPED_DAYS, Math.ceil((at - from) / (24 * HOUR)) + 1);
}

/** A project's meter, with one for each of its keys. */
class Meters {
  constructor(
    readonly project: Meter,
    readonly keys: Map<string, Meter>,
  ) {}

  copy() {
    return new Meters(
      this.project.copy(),
      new Map([...this.keys].map(([id, meter]) => [id, meter.copy()])),
    );
  }

  /** Why a cap stops the request, or null when none does. */
  stops(entry: Entry) {
    const key = this.keys.get(entry.keyId);
    if (key && !key.allows(entry)) return KEY_CAP_REACHED;
    return this.project.allows(entry) ? null : CAP_REACHED;
  }

  add({ keyId, sentAt, charged }: Entry) {
    this.project.add(sentAt, charged);
    this.keys.get(keyId)?.add(sentAt, charged);
  }
}

interface Before {
  meters: Meters;
  /** Requests that a cap stopped before the sample was loaded, and why. */
  stopped: Map<string, string>;
}
const known = new WeakMap<DemoState, Map<string, Before>>();

/** The meters as they stood when the sample was loaded. */
function metersBefore(state: DemoState, projectId: string): Before {
  const projects = known.get(state) ?? new Map<string, Before>();
  known.set(state, projects);
  const found = projects.get(projectId);
  if (found) return found;
  const { sample } = state;
  const own = state.runs
    .filter((run) => (run.projectId ?? FIRST_PROJECT) === projectId)
    .map((run) => fromRun(run, state))
    .filter(({ trial }) => !trial);
  const meterFor = (caps: readonly Cap[], runs: readonly Entry[]) =>
    new Meter(
      [
        ...caps.map(({ at, credits }) => ({ at, cap: credits })),
        ...runs.map(({ sentAt, charged }) => ({
          at: sentAt,
          credits: charged,
        })),
      ].sort((a, b) => a.at - b.at),
    );
  const keys = keysOf(state, projectId);
  const { caps } = settingsOf(state, projectId);
  const meters = new Meters(
    meterFor(caps, own),
    new Map(
      keys.map(({ id, caps = [] }) => [
        id,
        meterFor(
          caps,
          own.filter(({ keyId }) => keyId === id),
        ),
      ]),
    ),
  );
  const all = [...caps, ...keys.flatMap(({ caps = [] }) => caps)].sort(
    (a, b) => a.at - b.at,
  );
  const stopped = new Map<string, string>();
  const entries = sample
    ? history(sample.at, projectId, cappedDays(sample.at, all))
        .filter(allowed(state))
        .map(routed(state))
        .sort((a, b) => a.sentAt - b.sentAt)
    : [];
  for (const entry of entries) {
    const why = meters.stops(entry);
    if (why) stopped.set(entry.id, why);
    else meters.add(entry);
  }
  const before = { meters, stopped };
  projects.set(projectId, before);
  return before;
}

export interface CapUse {
  /** Null for no cap. */
  cap: number | null;
  /** Credits since the start of the month. */
  used: number;
  /** When it stopped new requests, if it has. */
  stoppedAt: number | null;
  resetsAt: number;
}

/** What a project, or one of its keys, has used this month, and whether its cap
 * has stopped it. */
export function capUse(
  state: DemoState,
  projectId: string,
  now: number,
  keyId?: string,
): CapUse {
  const { project, keys } =
    replay(state, now).live.get(projectId) ??
    metersBefore(state, projectId).meters.copy();
  const meter = keyId === undefined ? project : keys.get(keyId);
  if (!meter)
    return { cap: null, used: 0, stoppedAt: null, resetsAt: monthOf(now, 1) };
  meter.advance(now);
  const { cap, used, stoppedAt } = meter;
  return { cap, used, stoppedAt, resetsAt: monthOf(now, 1) };
}

/** What arrived since the sample was loaded, in the order it came. A request
 * fails with a 402 when a cap is reached, or when the credits have
 * run out by then. */
export const arrived = (state: DemoState, now: number) =>
  replay(state, now).list;

function replay(state: DemoState, now: number) {
  const { sample, payments } = state;
  const live = new Map<string, Meters>();
  const list: Entry[] = [];
  if (!sample) return { list, live };
  const metersOf = (projectId: string) => {
    const found = live.get(projectId);
    if (found) return found;
    const meters = metersBefore(state, projectId).meters.copy();
    live.set(projectId, meters);
    return meters;
  };
  let left = sample.balance;
  const paid = payments.filter(({ at }) => at > sample.at);
  const check = routed(state);
  for (const sent of stream(sample.at).filter(allowed(state))) {
    const entry = check(sent);
    if (entry.sentAt > now) break;
    while (paid[0]?.at <= entry.sentAt) left += paid.shift()?.credits ?? 0;
    const meters = metersOf(entry.projectId);
    const why = entry.code === NO_ROUTER ? null : meters.stops(entry);
    if (entry.code === NO_ROUTER) list.push(entry);
    else if (why) list.push(unpaid(entry, why));
    else if (entry.charged > left) list.push(unpaid(entry, OUT_OF_CREDITS));
    else {
      left -= entry.charged;
      meters.add(entry);
      list.push(entry);
    }
  }
  return { list, live };
}

/** Credits that the sample's requests have used since it was loaded. */
export const arrivedCredits = (state: DemoState, now: number) =>
  arrived(state, now).reduce((sum, entry) => sum + entry.charged, 0);

/** The quickstart sends this request from code. */
export const isQuickstart = ({ request }: Draft) =>
  request.promptText === QUICKSTART.request.promptText;

const lengthOf = (request: GenerationRequest, clipSeconds: number | null) =>
  "duration" in request
    ? request.duration
    : request.model === "aleph2"
      ? clipSeconds
      : null;

const CODES: Partial<Record<Run["scenario"], string>> = {
  moderated: "SAFETY.INPUT.TEXT",
  internal: "INTERNAL.BAD_OUTPUT.01",
};

/** A visitor's own run, as the console lists it. */
function fromRun(run: Run, { keys }: DemoState): Entry {
  const { draft, scenario, cancelledAt } = run;
  const { request, clipSeconds } = draft;
  const end = readTask(run, Number.MAX_SAFE_INTEGER);
  const projectId = run.projectId ?? FIRST_PROJECT;
  // The quickstart sends its request with a key. The playground doesn't.
  const key =
    run.source === "paid" && isQuickstart(draft)
      ? keys.find(
          (one) => one.disabledAt === null && one.projectId === projectId,
        )
      : undefined;
  return {
    id: run.id,
    projectId,
    keyId: key?.id ?? PLAYGROUND,
    model: request.model,
    seconds: lengthOf(request, clipSeconds),
    tag: null,
    configId: null,
    body: { ...request },
    sentAt: run.createdAt,
    tookMs: end.elapsedMs,
    waitedMs: scenario === "throttled" ? end.queuedMs : 0,
    outcome:
      cancelledAt !== null
        ? "cancelled"
        : scenario === "moderated" || scenario === "withheld"
          ? "refused"
          : scenario === "internal"
            ? "failed"
            : "succeeded",
    code:
      cancelledAt !== null
        ? null
        : scenario === "withheld"
          ? (end.failureCode ?? null)
          : (CODES[scenario] ?? null),
    cost: creditCost(draft),
    charged: end.credits,
    trial: run.source === "trial",
  };
}

const past = new Map<string, Entry[][]>();

/** The sample's requests before it was loaded. Each day is made once. */
function history(at: number, projectId: string, days: number) {
  const name = `${at} ${projectId}`;
  if (past.size > 12 && !past.has(name)) past.clear();
  const made = past.get(name) ?? [];
  past.set(name, made);
  const own = recent(at);
  const keys = SAMPLE_KEYS.filter((key) => key.projectId === projectId);
  while (made.length < days) {
    const ago = made.length;
    made.push(keys.flatMap((key) => requestsOn(key, at, ago, own)));
  }
  const list = made.slice(0, days).flat();
  if (projectId === FIRST_PROJECT) list.push(...own, ...sinceHour(at));
  return list;
}

/** Leaves out what the keys couldn't have sent, and fails what a cap stopped. */
function before(state: DemoState, projectId: string, entries: Entry[]) {
  const { stopped } = metersBefore(state, projectId);
  return entries
    .filter(allowed(state))
    .map(routed(state))
    .map((entry) => {
      const why = stopped.get(entry.id);
      return why ? unpaid(entry, why) : entry;
    });
}

/** A project's requests, newest first, as they stand now. */
export function requestsOf(
  state: DemoState,
  projectId: string,
  now: number,
  days = 30,
): ApiRequest[] {
  const own = state.runs
    .filter((run) => (run.projectId ?? FIRST_PROJECT) === projectId)
    .map((run) => fromRun(run, state));
  const sample = state.sample
    ? [
        ...before(
          state,
          projectId,
          history(state.sample.at, projectId, days + 1),
        ),
        ...arrived(state, now).filter((entry) => entry.projectId === projectId),
      ]
    : [];
  const from = addDays(now, 1 - days);
  return [...own, ...sample]
    .filter(({ sentAt }) => sentAt >= from && sentAt <= now)
    .sort((a, b) => b.sentAt - a.sentAt)
    .map((entry) => readEntry(entry, now));
}
