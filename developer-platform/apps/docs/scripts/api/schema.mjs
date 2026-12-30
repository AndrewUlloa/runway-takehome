// Turns Runway's OpenAPI file into the facts a reference page shows: names,
// types, limits and allowed values. It never copies Runway's descriptions. It
// passes each one to `describe`, which looks up our own wording.

const uniq = (items) => [...new Set(items)];

const branches = (schema) => {
  const options = schema.anyOf ?? schema.oneOf;
  return options ? options.flatMap(branches) : [schema];
};

const kind = (schema) => {
  if (schema.type) return schema.type;
  if (schema.properties) return "object";
  if ("const" in schema) return typeof schema.const;
  return "any";
};

const typeName = (schema) => {
  const type = kind(schema);
  if (type !== "array") return type;
  const items = uniq(branches(schema.items ?? {}).map(typeName));
  return items.length === 1 && items[0] !== "any"
    ? `array of ${items[0]}s`
    : "array";
};

const valuesOf = (schema) =>
  schema.enum ?? ("const" in schema ? [schema.const] : []);

/** Media links are a union of three string formats, which one word covers. */
const isMedia = (options) =>
  options.some(({ pattern }) => pattern?.startsWith("^runway:"));

const LIMITS = [
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "minLength",
  "maxLength",
  "minItems",
  "maxItems",
];

const variantName = (schema, index) => {
  for (const on of ["type", "mode", "model", "status", "code"]) {
    const tag = schema.properties?.[on]?.const;
    if (tag !== undefined) return { on, tag };
  }
  return { tag: schema.title ?? `Option ${index + 1}` };
};

export function reader(describe) {
  const fieldsOf = (schema, trail) =>
    Object.entries(schema.properties ?? {}).map(([name, value]) =>
      field(name, value, schema.required?.includes(name), [...trail, name]),
    );

  function shape(schema, trail) {
    const options = branches(schema);
    const objects = options.filter((option) => option.properties);
    if (objects.length === 1) return { fields: fieldsOf(objects[0], trail) };
    if (objects.length > 1) {
      const variants = objects.map((option, index) => {
        const name = variantName(option, index);
        return {
          ...name,
          text:
            option.description &&
            describe(option.description, [...trail, String(name.tag)]),
          fields: fieldsOf(option, [...trail, String(name.tag)]),
        };
      });
      return { variants };
    }
    const arrays = options.filter((option) => option.items);
    if (arrays.length) {
      const found = arrays
        .map(({ items }) => shape(items, trail))
        .filter(({ fields, variants }) => fields?.length || variants?.length);
      return found[0] ?? {};
    }
    const map = options.find(
      (option) =>
        typeof option.additionalProperties === "object" &&
        Object.keys(option.additionalProperties).length,
    );
    return map ? shape(map.additionalProperties, trail) : {};
  }

  function field(name, schema, required, trail) {
    const options = branches(schema).filter((option) => !option.not);
    const media = isMedia(options);
    const types = uniq(options.map(typeName));
    const itemValues = [];
    for (const { items } of options)
      if (items) itemValues.push(...branches(items).flatMap(valuesOf));
    const values = uniq([...options.flatMap(valuesOf), ...itemValues]);
    const limits = {};
    if (!media && options.length <= 2)
      for (const option of options)
        for (const key of LIMITS)
          if (key in option && !(key in limits)) limits[key] = option[key];
    if (limits.maximum === Number.MAX_SAFE_INTEGER) delete limits.maximum;
    if (limits.minimum === Number.MIN_SAFE_INTEGER) delete limits.minimum;
    const own =
      schema.description ??
      (options.length === 1 ? options[0].description : undefined);
    const inner = shape(schema, trail);
    return {
      name,
      type: types.filter((type) => type !== "null").join(" or ") || "any",
      ...(types.includes("null") && { nullable: true }),
      ...(required && { required: true }),
      ...(media && { media: true }),
      ...(schema.deprecated && { deprecated: true }),
      ...(own && { text: describe(own, trail) }),
      ...(values.length && { values }),
      ...(schema.default !== undefined && { default: schema.default }),
      ...(options.find(({ format }) => format) && {
        format: options.find(({ format }) => format).format,
      }),
      ...(Object.keys(limits).length && { limits }),
      ...(inner.fields?.length && { fields: inner.fields }),
      ...(inner.variants?.length && { variants: inner.variants }),
    };
  }
  return { field, fieldsOf, shape };
}
