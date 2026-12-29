import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { artFor, GROUPS, TYPES } from "./art.mjs";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url)));
const pages = read("pages.json");
const kinds = read("kinds.json");
const LANGS = ["en", "ja", "ko", "fr", "pt-br"];

test("every page has a known type, group and label, and one address", () => {
  assert.equal(new Set(pages.map((p) => p.slug)).size, pages.length);
  for (const p of pages) {
    assert.ok(TYPES[p.type], `${p.slug}: type ${p.type}`);
    assert.ok(GROUPS[p.group], `${p.slug}: group ${p.group}`);
    assert.ok(p.title.en, `${p.slug}: English title`);
    for (const lang of Object.keys(p.title)) {
      assert.ok(
        LANGS.includes(lang) && kinds[p.type][lang],
        `${p.slug}: ${lang}`,
      );
    }
  }
});

test("main pages are translated into every language", () => {
  for (const p of pages.filter((page) => page.main)) {
    assert.deepEqual(Object.keys(p.title).sort(), [...LANGS].sort(), p.slug);
  }
});

test("no two pages share a picture", () => {
  const seen = new Map();
  for (const p of pages) {
    const key = JSON.stringify(artFor(p));
    assert.ok(!seen.has(key), `${p.slug} matches ${seen.get(key)}`);
    seen.set(key, p.slug);
  }
});
