// Turns the facts in spec.json into the rows a page shows. The web page and its
// Markdown copy both use these rows, so they can't disagree.

import { t } from "./text";

export interface Field {
  name: string;
  type: string;
  nullable?: boolean;
  required?: boolean;
  deprecated?: boolean;
  text?: string;
  values?: readonly (string | number | boolean)[];
  default?: unknown;
  format?: string;
  limits?: Partial<Record<Limit, number>>;
  fields?: readonly Field[];
  variants?: readonly Variant[];
}

type Limit =
  | "minimum"
  | "maximum"
  | "exclusiveMinimum"
  | "minLength"
  | "maxLength"
  | "minItems"
  | "maxItems";

/** One of several shapes, chosen by the value of one field. */
export interface Variant {
  /** The field that chooses, such as "type". Missing when nothing does. */
  on?: string;
  tag: string;
  text?: string;
  fields: readonly Field[];
}

export interface Shape {
  fields?: readonly Field[];
  variants?: readonly Variant[];
}

export interface Row {
  /** With its parents, such as "estimatedCost.credits". */
  name: string;
  type: string;
  required?: boolean;
  deprecated?: boolean;
  /** Each is a sentence of its own. */
  texts: readonly string[];
  values: readonly string[];
  /** What each value means, when there is something to say. */
  meanings: readonly { value: string; text: string }[];
  groups: readonly Group[];
}

export interface Group {
  title: string;
  text?: string;
  rows: readonly Row[];
}

const number = (value: number) => value.toLocaleString("en-US");

const range = (min: number | undefined, max: number | undefined) => {
  const from = min === undefined ? "" : number(min);
  const to = max === undefined ? "" : number(max);
  return { from, to };
};

/** A limit that our text already mentions isn't said twice. */
function limitTexts({ limits = {}, text = "", values }: Field) {
  if (values?.every((value) => typeof value === "number")) return [];
  const found: string[] = [];
  const say = (
    min: number | undefined,
    max: number | undefined,
    both: string,
    atLeast: string,
    atMost: string,
  ) => {
    const { from, to } = range(min, max);
    const said = [from, to].every(
      (value) =>
        !value || new RegExp(`(?<![\\d,.])${value}(?![\\d,]*\\d)`).test(text),
    );
    if (said) return;
    if (from && to) found.push(t(both, { from, to }));
    else if (from) found.push(t(atLeast, { from }));
    else if (max === 1) found.push(t(atMost.replace("items", "item"), { to }));
    else found.push(t(atMost, { to }));
  };
  const { minimum, maximum, exclusiveMinimum, minLength, maxLength } = limits;
  if (exclusiveMinimum !== undefined && maximum !== undefined)
    found.push(
      t("More than {from}, up to {to}.", range(exclusiveMinimum, maximum)),
    );
  else if (minimum !== undefined || maximum !== undefined)
    say(
      minimum,
      maximum,
      "From {from} to {to}.",
      "{from} or more.",
      "Up to {to}.",
    );
  if (minLength === maxLength && maxLength !== undefined)
    found.push(t("Exactly {to} characters.", range(minLength, maxLength)));
  else if ((minLength ?? 0) > 1 || maxLength !== undefined)
    say(
      (minLength ?? 0) > 1 ? minLength : undefined,
      maxLength,
      "From {from} to {to} characters.",
      "{from} characters or more.",
      "Up to {to} characters.",
    );
  const { minItems, maxItems } = limits;
  if (minItems !== undefined && minItems === maxItems)
    found.push(t("Exactly {to} items.", range(minItems, maxItems)));
  else if ((minItems ?? 0) > 1 || maxItems !== undefined)
    say(
      (minItems ?? 0) > 1 ? minItems : undefined,
      maxItems,
      "From {from} to {to} items.",
      "{from} items or more.",
      "Up to {to} items.",
    );
  return found;
}

const FORMATS: Record<string, string> = {
  "date-time": "A date and time, such as `2026-12-01T00:00:00Z`.",
  date: "A date, such as `2026-12-01`.",
};

/** Fields that explain themselves in Runway's file, where a page needs a word. */
const COMMON: Record<string, string> = {
  model: "The model to use.",
  error: "What went wrong, in words for people.",
  version: "The version of the recipe.",
  ids: "Model IDs, as the model catalog lists them.",
  start_seconds: "Where the part begins, in seconds.",
  end_seconds: "Where the part ends, in seconds.",
  apiKeyId: "The ID of the API key.",
  amount: "The number of credits.",
  ratio: "Width and height of the result in pixels.",
};

const isDefaultSaid = ({ text = "" }: Field) => /default/i.test(text);

export function row(
  field: Field & { meanings?: Row["meanings"]; only?: string },
  prefix = "",
): Row[] {
  const name = `${prefix}${field.name}`;
  const isList = field.type.startsWith("array");
  const inside = `${name}${isList ? "[]" : ""}.`;
  const children = (field.fields ?? []).flatMap((child) => row(child, inside));
  // The parent of plain fields says nothing the fields don't.
  if (
    children.length &&
    !field.text &&
    !field.required &&
    !isList &&
    !field.only
  )
    return children;

  const { default: fallback, format, text = COMMON[field.name] } = field;
  const values = (field.values ?? []).map(String);
  const texts = [
    ...(text ? [t(text)] : []),
    ...limitTexts(field),
    ...(format && FORMATS[format] && !text?.includes("20")
      ? [t(FORMATS[format])]
      : []),
    ...(fallback !== undefined &&
    fallback !== null &&
    values.length !== 1 &&
    !isDefaultSaid(field)
      ? [
          t("The default is `{value}`.", {
            value:
              typeof fallback === "string"
                ? fallback
                : JSON.stringify(fallback),
          }),
        ]
      : []),
    ...(field.nullable && !/`?null`?|empty/i.test(text ?? "")
      ? [t("It can be `null`.")]
      : []),
    ...(field.only ? [field.only] : []),
  ];
  return [
    {
      name,
      type: field.type,
      required: field.required,
      deprecated: field.deprecated,
      texts,
      values: field.meanings?.length ? [] : values,
      meanings: field.meanings ?? [],
      groups: groupsOf(field.variants, inside),
    },
    ...children,
  ];
}

const title = (
  { on, tag, fields }: Variant,
  prefix: string,
  siblings: readonly Variant[],
) => {
  if (on)
    return t("When `{name}` is `{value}`", {
      name: `${prefix}${on}`,
      value: tag,
    });
  if (tag.endsWith("DryRun")) return t("When `dryRun` is on");
  if (tag.endsWith("TaskCreated")) return t("When a task starts");
  // Nothing chooses, so the heading names a field that only this shape has, or
  // only this shape requires.
  const others = siblings.filter((other) => other.tag !== tag);
  const own =
    fields.find(({ name }) =>
      others.every((other) =>
        other.fields.every((field) => field.name !== name),
      ),
    ) ??
    fields.find(
      ({ name, required }) =>
        others.every((other) =>
          other.fields.some((field) => field.name === name && !field.required),
        ) && required,
    );
  if (!own) throw new Error(`Give ${prefix}${tag} a heading`);
  return t("With `{name}`", { name: `${prefix}${own.name}` });
};

const groupsOf = (variants: readonly Variant[] = [], prefix = ""): Group[] =>
  variants.map((variant) => ({
    title: title(variant, prefix, variants),
    text: variant.text && t(variant.text),
    rows: variant.fields
      // The heading already gives this one's value.
      .filter(({ name }) => name !== variant.on)
      .flatMap((field) => row(field, prefix)),
  }));

/** Shapes that differ by status share most fields. One list is easier to read
 * than six, so a field that some lack says when it's there. */
function merge(on: string, variants: readonly Variant[]) {
  const seen = new Map<string, { field: Field; tags: string[] }>();
  for (const { tag, fields } of variants)
    for (const field of fields) {
      if (field.name === on) continue;
      const found = seen.get(field.name);
      if (!found) seen.set(field.name, { field, tags: [tag] });
      else {
        found.tags.push(tag);
        // The longest text covers the most cases.
        if ((field.text?.length ?? 0) > (found.field.text?.length ?? 0))
          found.field = field;
      }
    }
  const list = (tags: readonly string[]) => {
    const codes = tags.map((tag) => `\`${tag}\``);
    const last = codes.pop() ?? "";
    return codes.length
      ? t("{first} or {last}", { first: codes.join(", "), last })
      : last;
  };
  return [
    ...row({
      ...(variants[0].fields.find(({ name }) => name === on) as Field),
      values: variants.map(({ tag }) => tag),
      ...(variants.every(({ text }) => text) && {
        meanings: variants.map(({ tag, text = "" }) => ({
          value: tag,
          text: t(text),
        })),
      }),
    }),
    ...[...seen.values()].flatMap(({ field, tags }) =>
      row({
        ...field,
        ...(tags.length < variants.length && {
          only: t("Only when `{name}` is {values}.", {
            name: on,
            values: list(tags),
          }),
        }),
      }),
    ),
  ];
}

/** The rows of a response, or of a request body. */
export function rowsOf({ fields, variants = [] }: Shape) {
  if (fields)
    return { rows: fields.flatMap((field) => row(field)), groups: [] };
  const on = variants[0]?.on;
  if (on === "status") return { rows: merge(on, variants), groups: [] };
  return { rows: [], groups: groupsOf(variants) };
}
