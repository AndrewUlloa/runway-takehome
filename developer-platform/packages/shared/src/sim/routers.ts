// Model Routers: rules that pick the model for each request. A request names a
// router with `configId` in place of a model.

import { fill } from "../content/locales";
import { FIRST_PROJECT } from "./projects";
import type { DemoState } from "./store";

export const MAX_ROUTER_NAME_LENGTH = 40;
export const MAX_ROUTER_ID_LENGTH = 40;
export const MAX_DESCRIPTION_LENGTH = 80;

export const MAKES = ["video", "image", "audio"] as const;
export type Makes = (typeof MAKES)[number];
export const SHAPES = [
  "16:9, 720p",
  "9:16, 720p",
  "16:9, 1080p",
  "9:16, 1080p",
] as const;
export type Shape = (typeof SHAPES)[number];
type Size = "720p" | "1080p";

export interface RouterModel {
  id: string;
  name: string;
  makes: Makes;
  /** Credits a second, or for an image, at each size it can make. */
  price: Partial<Record<Size, number>>;
  /** The least it charges. */
  least?: number;
  /** Lengths in seconds. */
  lengths?: (seconds: number) => boolean;
  /** Needs an image or a video to start from, so words alone don't fit it. */
  needsInput?: boolean;
}

const VEO = (seconds: number) => [4, 6, 8].includes(seconds);

/** Read on December 30, 2026 from the models' own pages in the docs. Veo is
 * without sound, and GPT Image 2 is at high quality, its default. */
export const ROUTER_MODELS: readonly RouterModel[] = [
  {
    id: "aleph2",
    name: "Aleph 2.0",
    makes: "video",
    price: { "720p": 28, "1080p": 28 },
    least: 56,
    needsInput: true,
  },
  {
    id: "gen4_image",
    name: "Gen-4 Image",
    makes: "image",
    price: { "720p": 5, "1080p": 8 },
  },
  {
    id: "gen4_turbo",
    name: "Gen-4 Turbo",
    makes: "video",
    price: { "720p": 5 },
    needsInput: true,
  },
  {
    id: "gen4.5",
    name: "Gen-4.5",
    makes: "video",
    price: { "720p": 12 },
    lengths: (seconds) => seconds >= 2 && seconds <= 10,
  },
  {
    id: "gpt_image_2",
    name: "GPT Image 2",
    makes: "image",
    price: { "720p": 20, "1080p": 20 },
  },
  {
    id: "muse_image",
    name: "Muse Image",
    makes: "image",
    price: { "720p": 1, "1080p": 1 },
  },
  {
    id: "seed_audio",
    name: "Seed Audio 1.0",
    makes: "audio",
    price: { "720p": 0.25 },
    least: 5,
  },
  {
    id: "seedance2_5",
    name: "Seedance 2.5",
    makes: "video",
    price: { "720p": 30, "1080p": 68 },
    least: 80,
    lengths: (seconds) => seconds >= 4 && seconds <= 30,
  },
  {
    id: "veo3.1",
    name: "Veo 3.1",
    makes: "video",
    price: { "720p": 20, "1080p": 20 },
    lengths: VEO,
  },
  {
    id: "veo3.1_fast",
    name: "Veo 3.1 Fast",
    makes: "video",
    price: { "720p": 10, "1080p": 10 },
    lengths: VEO,
  },
];

/** Made-up models for the example of one that retires. The prices are the ones
 * on the page about it. */
export const RETIRING_MODEL: RouterModel = {
  id: "example_model_1",
  name: "Example Model 1",
  makes: "video",
  price: { "720p": 10 },
  lengths: (seconds) => seconds <= 10,
};
export const REPLACEMENT_MODEL: RouterModel = {
  id: "example_model_2",
  name: "Example Model 2",
  makes: "video",
  price: { "720p": 12 },
  lengths: (seconds) => seconds <= 10,
};
export const EXAMPLE_MODELS: readonly RouterModel[] = [
  RETIRING_MODEL,
  REPLACEMENT_MODEL,
];

export const modelName = (id: string) =>
  [...ROUTER_MODELS, ...EXAMPLE_MODELS].find((model) => model.id === id)
    ?.name ?? id;

export type Mode = "all" | "only" | "except";
export type Prefer = "cost" | "speed" | "quality";

/** Made up for this demo, because Runway doesn't publish its order. */
const ORDER: Record<Exclude<Prefer, "cost">, readonly string[]> = {
  speed: ["veo3.1_fast", "gen4.5", "seedance2_5", "muse_image", "gen4_image"],
  quality: ["gen4.5", "veo3.1", "seedance2_5", "gen4_image", "gpt_image_2"],
};

export interface Rules {
  name: string;
  description: string;
  mode: Mode;
  /** The models that `mode` names. Empty for all. */
  models: string[];
  prefer: Prefer;
  /** The most credits for one result. Null for no limit. */
  limits: Record<Makes, number | null>;
  /** Tries the next model when the best one is busy. */
  fallback: boolean;
}

export interface Router extends Rules {
  /** Sent as `configId`. It never changes. */
  id: string;
  createdAt: number;
  /** Kept, so the requests that still send its ID can fail. */
  deletedAt: number | null;
}

export const NEW_RULES: Rules = {
  name: "",
  description: "",
  mode: "all",
  models: [],
  prefer: "cost",
  limits: { video: null, image: null, audio: null },
  fallback: true,
};

const sample = (id: string, rules: Partial<Rules>): Router => ({
  ...NEW_RULES,
  ...rules,
  id,
  createdAt: 0,
  deletedAt: null,
});

export const SAMPLE_ROUTERS: readonly Router[] = [
  sample("preview-fast", {
    name: "Preview",
    description: "Quick previews while people edit",
    prefer: "speed",
    limits: { video: 60, image: null, audio: null },
  }),
  sample("final-export", {
    name: "Final export",
    mode: "only",
    models: ["gen4.5", "aleph2", "veo3.1"],
    prefer: "quality",
  }),
  sample("thumbnails", {
    name: "Thumbnails",
    mode: "except",
    models: ["seedance2_5", "veo3.1"],
  }),
];

export const withSampleRouters = (state: DemoState): DemoState => {
  const own = state.routers[FIRST_PROJECT] ?? [];
  const used = new Set(own.map(({ id }) => id));
  return {
    ...state,
    routers: {
      ...state.routers,
      [FIRST_PROJECT]: [
        ...own,
        ...SAMPLE_ROUTERS.filter(({ id }) => !used.has(id)),
      ],
    },
  };
};

export const RETIRING_ROUTER = "final-export";

/** The project with a router that still allows a model that retires. */
export const withRetiringModel = (
  state: DemoState,
  projectId: string,
): DemoState => {
  const routers = state.routers[projectId] ?? [];
  const example = SAMPLE_ROUTERS.filter(({ id }) => id === RETIRING_ROUTER).map(
    (router) => ({
      ...router,
      models: ["gen4.5", "aleph2", RETIRING_MODEL.id],
    }),
  );
  const at = routers.findIndex(({ id }) => id === RETIRING_ROUTER);
  return {
    ...state,
    routers: {
      ...state.routers,
      [projectId]:
        at < 0
          ? [...routers, ...example]
          : routers.toSpliced(at, 1, ...example),
    },
  };
};

export const routersOf = ({ routers }: DemoState, projectId: string) =>
  (routers[projectId] ?? []).filter(({ deletedAt }) => deletedAt === null);

const change = (
  state: DemoState,
  projectId: string,
  next: (routers: Router[]) => Router[],
): DemoState => ({
  ...state,
  routers: {
    ...state.routers,
    [projectId]: next(state.routers[projectId] ?? []),
  },
});

export const addRouter = (
  state: DemoState,
  projectId: string,
  id: string,
  rules: Rules,
  now = Date.now(),
) =>
  change(state, projectId, (routers) => [
    ...routers,
    { ...rules, id, createdAt: now, deletedAt: null },
  ]);

const changeRouter = (
  state: DemoState,
  projectId: string,
  id: string,
  next: Partial<Router>,
) =>
  change(state, projectId, (routers) =>
    routers.map((router) =>
      router.id === id && router.deletedAt === null
        ? { ...router, ...next }
        : router,
    ),
  );

export const saveRules = (
  state: DemoState,
  projectId: string,
  id: string,
  rules: Rules,
) => changeRouter(state, projectId, id, rules);

export const deleteRouter = (
  state: DemoState,
  projectId: string,
  id: string,
  now = Date.now(),
) => changeRouter(state, projectId, id, { deletedAt: now });

/** Whether an ID named a router when a request was sent. */
export const routerExisted = (
  { routers }: DemoState,
  projectId: string,
  id: string,
  at: number,
) =>
  (routers[projectId] ?? []).some(
    (router) =>
      router.id === id &&
      router.createdAt <= at &&
      (router.deletedAt === null || router.deletedAt > at),
  );

/** An ID made from a name, such as preview-fast from Preview fast. */
export const routerIdFrom = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, MAX_ROUTER_ID_LENGTH)
    .replace(/^-|-$/g, "");

export function routerNameError(name: string, t = fill): string | null {
  return name.trim() === "" ? t("Enter a name.") : null;
}

export function routerIdError(
  id: string,
  taken: readonly string[],
  t = fill,
): string | null {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))
    return t("Use lowercase letters, numbers and hyphens, such as {example}.", {
      example: "preview-fast",
    });
  if (!taken.includes(id)) return null;
  let next = 2;
  while (taken.includes(`${id}-${next}`)) next++;
  return t("Another router in this project uses this ID. Try {id}.", {
    id: `${id}-${next}`,
  });
}

export interface Wanted {
  makes: Makes;
  seconds: number;
  shape: Shape;
}

export type Pick =
  | { model: RouterModel; credits: number }
  /** The limit is too low. This is the cheapest that would do it. */
  | { over: number; model: RouterModel; credits: number }
  /** No allowed model can make it. */
  | { over: null };

function costOf(model: RouterModel, { makes, seconds, shape }: Wanted) {
  const size: Size =
    makes === "audio" || shape.endsWith("720p") ? "720p" : "1080p";
  const price = model.price[size];
  if (
    model.makes !== makes ||
    model.needsInput ||
    price === undefined ||
    (makes === "video" && !model.lengths?.(seconds))
  )
    return null;
  const cost = makes === "image" ? price : price * seconds;
  return Math.max(model.least ?? 0, Math.ceil(cost));
}

/** The model that a router's rules pick for a request made from words. */
export function pickModel(
  { mode, models, prefer, limits }: Rules,
  wanted: Wanted,
): Pick {
  const fits = [
    ...ROUTER_MODELS.filter(
      ({ id }) => mode === "all" || models.includes(id) === (mode === "only"),
    ),
    // These aren't real, so a router has to name them.
    ...EXAMPLE_MODELS.filter(
      ({ id }) => mode === "only" && models.includes(id),
    ),
  ]
    .flatMap((model) => {
      const credits = costOf(model, wanted);
      return credits === null ? [] : [{ model, credits }];
    })
    .sort((a, b) => a.credits - b.credits);
  if (fits.length === 0) return { over: null };
  const limit = limits[wanted.makes];
  const affordable = fits.filter(
    ({ credits }) => limit === null || credits <= limit,
  );
  if (affordable.length === 0) return { over: limit ?? 0, ...fits[0] };
  if (prefer === "cost") return affordable[0];
  const place = ({ model }: { model: RouterModel }) => {
    const at = ORDER[prefer].indexOf(model.id);
    return at < 0 ? ORDER[prefer].length : at;
  };
  return affordable.sort((a, b) => place(a) - place(b))[0];
}
