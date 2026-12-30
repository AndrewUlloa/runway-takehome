// Everything one page shows, from the facts, Runway's texts and the samples.

import type { NavGroup } from "@repo/shared/content/links";
import { LANGS, type Lang } from "@repo/shared/content/locales";
import { getSample } from "../content/sample-data";
import type { SampleCode } from "../content/samples";
import { type Cost, costOf, withCost } from "./costs";
import {
  type FieldSet,
  type Group,
  type Row,
  rowsOf,
  type Variant,
} from "./fields";
import { groupsIn, OPERATIONS, type Operation } from "./operations";
import answers from "./responses.json";
import spec from "./spec.json";
import { type Text, textIn } from "./text";

interface Reply extends FieldSet {
  status: string;
  text?: string;
}

interface Facts {
  at: string;
  /** What the header for tags says, where it works. */
  tags?: string;
  path: FieldSet["fields"];
  query: FieldSet["fields"];
  body?: FieldSet;
  responses: Reply[];
}

interface Example {
  status: number;
  /** Tells several examples of one status apart. */
  title?: string;
  body?: unknown;
}

const facts = new Map(
  (spec as unknown as Facts[]).map((entry) => [entry.at, entry]),
);
const examples: Record<string, Example[] | undefined> = answers.responses;

/** Operations that the samples file calls something else. */
const SAMPLE_IDS: Record<string, string> = {
  "create-upload": "upload",
  "multi-shot-video--auto": "multi-shot-video",
  "multi-shot-video--custom": "multi-shot-custom",
};
const sampleId = (id: string) => SAMPLE_IDS[id] ?? id;

/** The model a page opens with, ahead of the one in Runway's own sample. */
const FIRST: Record<string, string> = {
  "text-to-video": "gen4.5",
  "image-to-video": "gen4.5",
  "text-to-image": "gen4_image",
};

export const HOME = "/api";
export const pathOf = (id: string) => `${HOME}/${id}`;

/** A part of the parameters, such as the body. */
export interface Section {
  id: "path" | "query" | "body" | "headers";
  title: string;
  rows: readonly Row[];
  groups: readonly Group[];
}

export interface Picker {
  /** "model" or "mode", the field that changes the others. */
  on: string;
  first: string;
  variants: readonly { tag: string; rows: readonly Row[] }[];
}

const tagsRow = (t: Text, text: string): Row => ({
  name: "X-Runway-Tags",
  type: "string",
  texts: [t.runway(text)],
  values: [],
  meanings: [],
  groups: [],
});

/** From Runway's list of HTTP errors. An operation can say more. */
export const COMMON_ERRORS = {
  400: "There is a problem with one of the inputs for the request. Expect a JSON response with an `error` member with a human-readable explanation of the problem.",
  401: "The provided API key is not valid.",
  404: "Requests will return a 404 when the referenced resource is not available",
  429: "If the client makes too many requests to the API within a period of time, this response code will be returned. This may be returned when an integration's limits have been reached.",
  "502, 503, 504": "This error is returned when Runway is shedding load",
};

export interface ErrorRow {
  status: string;
  text: string;
  /** The body's fields, when there is more than `error`. */
  rows: readonly Row[];
  groups: readonly Group[];
}

function errorsOf(t: Text, { path, responses }: Facts): ErrorRow[] {
  const own = new Map(
    responses
      .filter(({ status }) => !status.startsWith("2"))
      .map((entry) => [entry.status, entry]),
  );
  const said = {
    ...COMMON_ERRORS,
    ...Object.fromEntries(
      [...own].flatMap(([status, { text }]) =>
        // Two endpoints only say "Error".
        text && text !== "Error" ? [[status, text]] : [],
      ),
    ),
  };
  return Object.entries(said)
    .filter(([status]) => status !== "404" || own.has(status) || path?.length)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([status, text]) => {
      const shape = own.get(status);
      const { rows, groups } = rowsOf(shape ?? {}, t);
      return {
        status,
        text: t.runway(text),
        ...(rows.length + groups.length > 1
          ? { rows, groups }
          : { rows: [], groups: [] }),
      };
    });
}

/** One sample, or one for each model or mode. */
function samplesOf(id: string, tags?: readonly string[]) {
  const own = getSample(sampleId(id)).code;
  if (!tags) return { code: own };
  const { model, mode } = JSON.parse(own.json ?? "{}");
  const variants = Object.fromEntries(
    tags.map((tag): [string, SampleCode] => [
      tag,
      tag === model ? own : getSample(sampleId(`${id}--${tag}`)).code,
    ]),
  );
  const first: string = FIRST[id] ?? model ?? mode;
  return { code: variants[first], variants, first };
}

/** What the sample costs, for each model or mode, when the response says. */
function costsOf(
  t: Text,
  id: string,
  answers: readonly Example[],
  code: SampleCode,
  variants: Record<string, SampleCode> = { "": code },
): Record<string, Cost> | undefined {
  if (
    !answers.some(
      ({ body }) => Object(body).estimatedCost && !Object(body).status,
    )
  )
    return;
  return Object.fromEntries(
    Object.entries(variants).map(([tag, code]) => [
      tag,
      costOf(t, id, tag, (code as { json?: string }).json),
    ]),
  );
}

function pageOf(
  t: Text,
  operation: Operation & { group: string; groupTitle: string },
) {
  const { id, at } = operation;
  const found = facts.get(at);
  const responsesTo = examples[sampleId(id)];
  if (!(found && responsesTo)) throw new Error(`No facts for ${id}`);
  const [method, address] = at.split(" ");
  const { body, tags, responses } = found;
  const variants: readonly Variant[] | undefined = body?.variants;

  const {
    code,
    first,
    variants: byVariant,
  } = samplesOf(
    id,
    variants?.map(({ tag }) => tag),
  );
  if (!code) throw new Error(`No sample for ${id}`);

  const costs = costsOf(t, id, responsesTo, code, byVariant);
  const answered = responsesTo.map(({ status, title, body }) => ({
    status,
    title: title && t(title),
    body: costs ? withCost(body, costs[first ?? ""]) : body,
  }));

  const sections: Section[] = [
    { id: "path", title: t("Path"), ...rowsOf({ fields: found.path }, t) },
    { id: "query", title: t("Query"), ...rowsOf({ fields: found.query }, t) },
    {
      id: "body",
      title: t("Body"),
      ...(variants ? { rows: [], groups: [] } : rowsOf(body ?? {}, t)),
    },
    {
      id: "headers",
      title: t("Headers"),
      rows: tags ? [tagsRow(t, tags)] : [],
      groups: [],
    },
  ];
  const picker: Picker | undefined =
    variants && first
      ? {
          on: variants[0].on ?? "",
          first,
          variants: variants.map(({ tag, fields }) => ({
            tag,
            // The field that chooses comes first, under its picker.
            ...rowsOf(
              {
                fields: [
                  ...fields.filter(({ name }) => name === variants[0].on),
                  ...fields.filter(({ name }) => name !== variants[0].on),
                ],
              },
              t,
            ),
          })),
        }
      : undefined;
  const success = responses.find(({ status }) => status.startsWith("2"));
  if (!success) throw new Error(`No success response for ${id}`);

  return {
    ...operation,
    path: pathOf(id),
    method,
    address,
    sections: sections.filter(
      ({ id, rows, groups }) =>
        rows.length || groups.length || (picker && id === "body"),
    ),
    picker,
    response: { status: success.status, ...rowsOf(success, t) },
    errors: errorsOf(t, found),
    lang: t.lang,
    examples: responses.some(({ status }) => status === "429")
      ? [
          ...answered,
          { status: 429, title: undefined, body: answers.errors[429] },
        ]
      : answered,
    costs,
    code,
    variants: byVariant,
  };
}

export type Reference = ReturnType<typeof pageOf>;

const BY_LANG = new Map(
  LANGS.map((lang): [Lang, readonly Reference[]] => {
    const t = textIn(lang);
    return [
      lang,
      groupsIn(t).flatMap(({ id, title, operations }) =>
        operations.map((operation) =>
          pageOf(t, { ...operation, group: id, groupTitle: title }),
        ),
      ),
    ];
  }),
);

/** Every operation's page in one language, in reading order. */
export const referenceIn = (lang: Lang) => BY_LANG.get(lang) ?? [];
export const REFERENCE = referenceIn("en");

const MADE_BY: Record<string, string> = {
  Characters: "get-avatar",
  Voices: "get-voice",
};

/** Where to go next from a page. */
export function relatedTo({ id, returns, group, lang }: Reference) {
  const t = textIn(lang);
  const link = (id: string, text: string) => {
    const found = OPERATIONS.find((operation) => operation.id === id);
    if (!found) throw new Error(`No operation ${id}`);
    return { label: t.runway(found.title), reason: t(text), path: pathOf(id) };
  };
  const overview = {
    label: t("API reference"),
    reason: t("The address, headers and errors that every request shares"),
    path: HOME,
  };
  const all =
    returns === "task"
      ? [
          link("get-task", "Follow the task and get the result"),
          {
            label: t("Task failures"),
            reason: t("Look up a failure code and what to do next"),
            path: "/errors/task-failures",
          },
          link("create-upload", "Use a file that has no public link"),
          overview,
        ]
      : returns === "run"
        ? [
            link(
              "get-workflow-invocation",
              "Follow the run and get the results",
            ),
            link("get-workflow", "See which inputs you can change"),
            overview,
          ]
        : [
            ...(MADE_BY[group] && MADE_BY[group] !== id
              ? [link(MADE_BY[group], "Check the status before you use it")]
              : []),
            ...(group === "Tasks"
              ? [link("create-upload", "Use a file that has no public link")]
              : []),
            overview,
          ];
  return all.filter(({ path }) => path !== pathOf(id));
}

export const neighbors = ({ id, lang }: Reference) => {
  const pages = referenceIn(lang);
  const at = pages.findIndex((entry) => entry.id === id);
  const named = (entry?: Reference) =>
    entry && { label: entry.title, path: entry.path };
  return {
    previous: named(pages[at - 1]) ?? {
      label: textIn(lang)("API reference"),
      path: HOME,
    },
    next: named(pages[at + 1]),
  };
};

export const navIn = (lang: Lang): readonly NavGroup[] =>
  groupsIn(textIn(lang)).map(({ title, operations }) => ({
    label: title,
    items: operations.map(({ id, title }) => ({
      label: title,
      path: pathOf(id),
    })),
  }));
export const REFERENCE_NAV = navIn("en");
