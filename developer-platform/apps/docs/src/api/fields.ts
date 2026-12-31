// Turns the facts in spec.json into the rows a page shows. The web page and its
// Markdown copy both use these rows, so they can't disagree.

import { type Text, textIn } from "./text";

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

export interface FieldSet {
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

const english = textIn("en");

const range = (
  min: number | undefined,
  max: number | undefined,
  { number }: Text,
) => {
  const from = min === undefined ? "" : number(min);
  const to = max === undefined ? "" : number(max);
  return { from, to };
};

/** A limit that the text already mentions isn't said twice. */
function limitTexts({ limits = {}, text = "", values }: Field, t: Text) {
  if (values?.every((value) => typeof value === "number")) return [];
  const found: string[] = [];
  const say = (
    min: number | undefined,
    max: number | undefined,
    both: string,
    atLeast: string,
    atMost: string,
  ) => {
    const { from, to } = range(min, max, t);
    const said = Object.values(range(min, max, english)).every(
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
      t("More than {from}, up to {to}.", range(exclusiveMinimum, maximum, t)),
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
    found.push(t("Exactly {to} characters.", range(minLength, maxLength, t)));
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
    found.push(t("Exactly {to} items.", range(minItems, maxItems, t)));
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

/** Fields that explain themselves in Runway's file, where a page needs a word.
 * A name with a dot matches the end of the full name, and wins. */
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
  promptImage:
    "An image to start from, as an HTTPS link, a Runway upload or a data URI. A list of objects also says where each image goes.",
  "promptImage.position": "Where the image goes in the video.",
  promptText: "What to make, in words.",
  outputFormat: "The file type of the result.",
  sampleRate: "The sample rate of the result, in hertz.",
  targetLanguage: "The language to translate into.",
  "glossaries.source": "The word or phrase to translate.",
  "glossaries.target": "The translation to use for it.",
  media: "The recording or video whose voice changes.",
  referenceImages: "Images of the object.",
  "referenceImages.type": "The side of the object that the image shows.",
  texture: "Adds a texture to the model.",
  pbr: "Adds materials that react to light (PBR).",
  geometryQuality: "How detailed the shape is.",
  textureQuality: "How detailed the texture is.",
  autoSize: "Scales the model to the size of the real object.",
  textureAlignment: "What the texture follows more closely.",
  orientation: "Which way the model faces.",
  seed: "Use the same number again to get a similar result.",
  modelSeed: "Steers the shape. Use it again to get a similar one.",
  textureSeed: "Steers the texture. Use it again to get a similar one.",
  imageSeed:
    "Steers the image made on the way. Use it again for a similar one.",
  settings: "The rules for this router.",
  "models.mode":
    "Whether the router uses every model except some, or only the ones you list.",
  "maxCreditsPerGeneration.video": "The most credits for one video.",
  "maxCreditsPerGeneration.image": "The most credits for one image.",
  "maxCreditsPerGeneration.audio": "The most credits for one audio file.",
  "maxCreditsPerGeneration.mesh": "The most credits for one 3D model.",
  id: "The ID.",
  requestId: "The ID of the request.",
  resolvedInput: "The input that the chosen model received.",
  "boundingBox.absolute": "The box in pixels.",
  "boundingBox.normalized": "The box as a share of the image size.",
  schemaVersion: "The version of the format of this list.",
  "nodeOutputs.value": "The new value for this output.",
  "voice.presetId": "The ID of a preset voice.",
  "voice.id": "The ID of a voice you made.",
  from: "What to make the voice from.",
  "usage.models": "Use for each model.",
  results: "The credits used on each day.",
  usedCredits: "The credits used, by model.",
};
const commonText = (name: string) => {
  const plain = name.replaceAll("[]", "").split(".");
  return COMMON[plain.slice(-2).join(".")] ?? COMMON[plain.at(-1) ?? ""];
};

/** An audit log can hold any of about 180 details, whose names say what they
 * are. One list of names reads better than 180 rows. */
const MANY_FIELDS = 100;

const isDefaultSaid = ({ text = "" }: Field) => /default/i.test(text);

export function row(
  field: Field & { meanings?: Row["meanings"]; only?: string },
  t: Text,
  prefix = "",
): Row[] {
  const name = `${prefix}${field.name}`;
  const isList = field.type.startsWith("array");
  const inside = `${name}${isList ? "[]" : ""}.`;
  const children = (field.fields ?? []).flatMap((child) =>
    row(child, t, inside),
  );
  // The parent of plain fields says nothing the fields don't.
  if (
    children.length &&
    !field.text &&
    !field.required &&
    !isList &&
    !field.only
  )
    return children;

  if (children.length > MANY_FIELDS)
    return [
      {
        name,
        type: field.type,
        required: field.required,
        texts: [
          ...(field.text ? [t.runway(field.text)] : []),
          t(
            "Each action has its own details. These are the names it can hold.",
          ),
        ],
        values: (field.fields ?? []).map((child) => child.name),
        meanings: [],
        groups: [],
      },
    ];

  const { default: fallback, format, text = commonText(name) } = field;
  const values = (field.values ?? []).map(String);
  // A field with one value and no text says only that.
  const only = !text && values.length === 1;
  const texts = [
    ...(field.text ? [t.runway(field.text)] : text ? [t(text)] : []),
    ...(only ? [t("Always `{value}`.", { value: values[0] })] : []),
    ...limitTexts(field, t),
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
      values: field.meanings?.length || only ? [] : values,
      meanings: field.meanings ?? [],
      groups: groupsOf(field.variants, t, inside),
    },
    ...children,
  ];
}

const title = (
  { on, tag, fields }: Variant,
  prefix: string,
  siblings: readonly Variant[],
  t: Text,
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
    fields.find(
      ({ name, type }) =>
        type !== "any" &&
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

/** The fields that every shape has are listed once, ahead of the others. */
function groupsOf(
  variants: readonly Variant[] = [],
  t: Text,
  prefix = "",
): Group[] {
  const same = (field: Field) => JSON.stringify(field);
  const [first, ...others] = variants;
  const shared = new Set(
    others.length > 0
      ? first.fields
          .map(same)
          .filter((field) =>
            others.every(({ fields }) => fields.map(same).includes(field)),
          )
      : [],
  );
  const rows = (fields: readonly Field[]) =>
    fields.flatMap((field) => row(field, t, prefix));
  return [
    ...(shared.size
      ? [
          {
            title: t("In every case"),
            rows: rows(first.fields.filter((field) => shared.has(same(field)))),
          },
        ]
      : []),
    ...variants.map((variant) => ({
      title: title(variant, prefix, variants, t),
      text: variant.text && t.runway(variant.text),
      rows: rows(
        variant.fields
          // The heading already gives this one's value.
          .filter(({ name }) => name !== variant.on)
          // The file marks a field that this shape can't have as "any".
          .filter(({ type, text }) => type !== "any" || text)
          .filter((field) => !shared.has(same(field))),
      ),
    })),
  ];
}

/** Shapes that differ by status share most fields. One list is easier to read
 * than six, so a field that some lack says when it's there. */
function merge(on: string, variants: readonly Variant[], t: Text) {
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
      ? t("{first} or {last}", { first: t.list(codes), last })
      : last;
  };
  return [
    ...row(
      {
        ...(variants[0].fields.find(({ name }) => name === on) as Field),
        values: variants.map(({ tag }) => tag),
        ...(variants.every(({ text }) => text) && {
          meanings: variants.map(({ tag, text = "" }) => ({
            value: tag,
            text: t.runway(text),
          })),
        }),
      },
      t,
    ),
    ...[...seen.values()].flatMap(({ field, tags }) =>
      row(
        {
          ...field,
          ...(tags.length < variants.length && {
            only: t("Only when `{name}` is {values}.", {
              name: on,
              values: list(tags),
            }),
          }),
        },
        t,
      ),
    ),
  ];
}

/** The rows of a response, or of a request body. */
export function rowsOf({ fields, variants = [] }: FieldSet, t: Text) {
  if (fields)
    return { rows: fields.flatMap((field) => row(field, t)), groups: [] };
  const on = variants[0]?.on;
  if (on === "status") return { rows: merge(on, variants, t), groups: [] };
  return { rows: [], groups: groupsOf(variants, t) };
}
