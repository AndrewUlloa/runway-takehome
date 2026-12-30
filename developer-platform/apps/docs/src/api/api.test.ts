import { TRANSLATED } from "@repo/shared/content/locales";
import { describe, expect, it } from "vitest";
import { llms, llmsFull } from "../content/discovery";
import { findPage } from "../content/pages";
import { SAMPLE_LANGUAGES, type SampleCode } from "../content/samples";
import type { Group, Row } from "./fields";
import { OPERATIONS } from "./operations";
import { REFERENCE, REFERENCE_NAV, referenceIn } from "./reference";
import { sampleIn } from "./sample-code";
import spec from "./spec.json";
import { textIn } from "./text";
import translations from "./translations.json";

/** A page's code: one sample, or one for each model or mode. */
const samplesOf = ({ id, code, variants }: (typeof REFERENCE)[number]) =>
  Object.entries(variants ?? { "": code }).map(
    ([tag, code]) => [tag ? `${id} ${tag}` : id, code] as [string, SampleCode],
  );
const inside = (rows: readonly Row[], groups: readonly Group[]): Row[] => [
  ...rows.flatMap((row) => [row, ...inside([], row.groups)]),
  ...groups.flatMap((group) => inside(group.rows, [])),
];
const allRows = ({
  sections,
  picker,
  response,
  errors,
}: (typeof REFERENCE)[number]) =>
  [
    ...sections,
    response,
    ...errors,
    ...(picker?.variants ?? []).map(({ rows }) => ({ rows, groups: [] })),
  ].flatMap(({ rows, groups }) => inside(rows, groups));

describe("the API reference", () => {
  it("has a page for every endpoint in Runway's API file", () => {
    expect(spec).toHaveLength(74);
    expect(OPERATIONS.map(({ at }) => at).sort()).toEqual(
      spec.map(({ at }) => at).sort(),
    );
    const listed = REFERENCE_NAV.flatMap(({ items }) => items);
    for (const { path, title } of REFERENCE) {
      expect(findPage(path)?.title).toBe(title);
      expect(listed).toContainEqual({ label: title, path });
      expect(llms()).toContain(`${path}.md)`);
    }
    expect(llms()).toContain("## API reference");
    expect(llmsFull()).not.toContain("# Image to video\n");
  });

  it("has a sample for every model and mode", () => {
    for (const { at, body } of spec as {
      at: string;
      body?: { variants?: { tag: string }[] };
    }[]) {
      const page = REFERENCE.find((entry) => entry.at === at);
      const tags = body?.variants?.map(({ tag }) => tag);
      expect(page?.picker?.variants.map(({ tag }) => tag)).toEqual(tags);
      expect(page?.variants && Object.keys(page.variants)).toEqual(tags);
    }
  });

  it("has every sample in every language", () => {
    expect(SAMPLE_LANGUAGES).toHaveLength(11);
    const instead: Record<string, Set<string>> = {};
    for (const page of REFERENCE)
      for (const [name, code] of samplesOf(page))
        for (const { id } of SAMPLE_LANGUAGES) {
          const sample = sampleIn(code, id);
          expect(sample.code.length, `${name} in ${id}`).toBeGreaterThan(20);
          if (sample.language === id) continue;
          instead[id] ??= new Set();
          instead[id].add(page.id);
        }
    // Where Runway has no tool, the page shows HTTP and says so. The command
    // line tool covers generation, tasks and the model list.
    const { cli, ...sdks } = instead;
    expect(sdks).toEqual({
      python: new Set(["audio-to-audio"]),
      typescript: new Set(["audio-to-audio"]),
      javascript: new Set(["audio-to-audio"]),
    });
    const covered = ["Video", "Image", "Audio", "3D", "Tasks"];
    expect(cli).toEqual(
      new Set(
        REFERENCE.filter(({ group }) => !covered.includes(group)).map(
          ({ id }) => id,
        ),
      ),
    );
  });

  it("only sends fields and values that the page lists", () => {
    for (const page of REFERENCE)
      for (const [name, { json }] of samplesOf(page) as [
        string,
        { json?: string },
      ][]) {
        const tag = name.split(" ")[1];
        const body = page.sections.find(({ title }) => title === "Body");
        const rows =
          page.picker?.variants.find((variant) => variant.tag === tag)?.rows ??
          (body && inside(body.rows, body.groups));
        if (!(json && rows)) continue;
        const sent: Record<string, unknown> = JSON.parse(json);
        const known = rows.map((row) => row.name);
        for (const [key, value] of Object.entries(sent)) {
          expect(
            known.some((row) => row.split(/[.[]/)[0] === key),
            `${name} sends ${key}`,
          ).toBe(true);
          const row = rows.find((row) => row.name === key);
          // A length can be a number or "auto", and only "auto" is a listed value.
          const open = typeof value === "number" && row?.type.includes(" or ");
          if (row?.values.length && typeof value !== "object" && !open)
            expect(row.values, `${name} ${key}`).toContain(String(value));
        }
        if (page.picker)
          for (const row of rows)
            if (row.required && !/[.[]/.test(row.name))
              expect(sent, name).toHaveProperty([row.name]);
      }
  });

  it("shows what the request beside it costs", () => {
    const costs = (id: string) =>
      REFERENCE.find((page) => page.id === id)?.costs ?? {};
    // The Quickstart, billing and console give the first one the same price.
    expect(costs("text-to-video")["gen4.5"]).toEqual({ credits: 60 });
    expect(costs("text-to-video").pixverse_v7).toEqual({ credits: 36 });
    expect(costs("text-to-video").kling_4_flash).toEqual({ credits: 47 });
    expect(costs("text-to-image").gen4_image).toEqual({ credits: 5 });
    expect(costs("video-to-video").kling_4_flash.credits).toBe(63);

    const unlisted = REFERENCE.flatMap(({ id, costs = {} }) =>
      Object.entries(costs).flatMap(([tag, { credits }]) =>
        credits ? [] : [`${id} ${tag}`.trim()],
      ),
    );
    // Runway's price list leaves these out. Any other model needs its price.
    expect(unlisted.sort()).toEqual(
      [
        "audio-to-audio",
        "image-to-mesh seed3d_3_0",
        ...["image-to-video", "text-to-video", "video-to-video"].flatMap(
          (id) => [`${id} hailuo3_highspeed`, `${id} hailuo3_lite`],
        ),
        "text-to-image recraft_v4_1_flash",
        "text-to-image recraft_v4_1_vector",
        "text-to-speech gemini_3.8_flash_lite_tts",
        "text-to-speech gemini_3.8_flash_tts",
        "text-to-speech seed_audio_1_5",
        "video-to-audio seed_audio_1_5",
      ].sort(),
    );

    for (const { examples, costs, picker } of REFERENCE)
      if (costs)
        expect(Object(examples[0].body).estimatedCost?.credits).toBe(
          costs[picker?.first ?? ""].credits,
        );
    const task = REFERENCE.find(({ id }) => id === "get-task")?.examples ?? [];
    for (const { body } of task) {
      const { estimatedCost, cost, status } = Object(body);
      if (estimatedCost ?? status === "SUCCEEDED")
        expect((estimatedCost ?? cost).credits).toBe(60);
    }
  });

  it("explains every field", () => {
    for (const page of REFERENCE)
      for (const { name, texts, meanings } of allRows(page))
        expect(
          texts.length + meanings.length,
          `${page.id} ${name}`,
        ).toBeGreaterThan(0);
  });

  it("shows a response for every endpoint, and the errors they share", () => {
    for (const { id, errors, examples, response, method } of REFERENCE) {
      expect(examples.length, id).toBeGreaterThan(0);
      expect(String(examples[0].status)).toBe(response.status);
      const statuses = errors.map(({ status }) => status);
      expect(statuses, id).toEqual(
        expect.arrayContaining(["400", "401", "429", "502, 503, 504"]),
      );
      expect(["GET", "POST", "PATCH", "PUT", "DELETE"]).toContain(method);
    }
  });

  it("says the same in every language", () => {
    const facts = (page: (typeof REFERENCE)[number]) =>
      allRows(page).map(
        ({ name, type, required, values, meanings, texts }) => ({
          name,
          type,
          required,
          values,
          meanings: meanings.map(({ value }) => value),
          texts: texts.length,
        }),
      );
    for (const lang of TRANSLATED)
      for (const [index, page] of referenceIn(lang).entries()) {
        const english = REFERENCE[index];
        expect(page.path).toBe(english.path);
        expect(facts(page), `${page.id} in ${lang}`).toEqual(facts(english));
      }
  });

  it("keeps the code and values of each text in its translations", () => {
    const parts = (text: string) =>
      [...new Set(text.match(/`[^`]*`|\{\w+\}|\]\([^)]*\)/g))].sort();
    for (const [english, row] of Object.entries(translations))
      for (const [lang, text] of Object.entries(row))
        expect(parts(text), `${lang}: ${english}`).toEqual(parts(english));
    expect(textIn("fr").number(1500)).toBe("1\u202f500");
    expect(() => textIn("ja")("Not translated")).toThrow("No ja translation");
  });
});
