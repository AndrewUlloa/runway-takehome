import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { artFor, breaks, GROUPS, TYPES } from "./art.mjs";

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

test("titles break around names, not inside them", () => {
  assert.equal(breaks("avec Kling 4.5 avant"), "avec Kling\u00a04.5 avant");
  // A long name can still split, so no line ends up holding only "Lite".
  assert.equal(
    breaks("Grok Imagine Video 1.5 Lite"),
    "Grok Imagine Video\u00a01.5 Lite",
  );
  assert.equal(
    breaks("이제 Runway Dev에서 Nano Banana 3을"),
    "이제 Runway\u00a0Dev에서 Nano\u00a0Banana\u00a03을",
  );
  assert.equal(
    breaks("Charactersクイックスタート"),
    "Characters\u200bクイックスタート",
  );
  assert.equal(breaks("各APIキー"), "各APIキー");
  assert.equal(
    breaks("Créer de la parole", "fr"),
    "Créer de\u00a0la\u00a0parole",
  );
  assert.equal(
    breaks("Referência de ferramentas", "pt-br"),
    "Referência de\u00a0ferramentas",
  );
  assert.equal(
    breaks("참조 동영상과 참조 오디오", "ko"),
    "참조\u00a0동영상과 참조\u00a0오디오",
  );
  assert.equal(breaks("Modèle de base", "en"), "Modèle de base");
});
