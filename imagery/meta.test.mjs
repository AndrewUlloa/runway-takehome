import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { pageMeta, shareMeta } from "./meta.mjs";

const pages = JSON.parse(
  readFileSync(new URL("pages.json", import.meta.url), "utf8"),
);
const get = (tags, key) =>
  tags.find((t) => (t.property ?? t.name) === key)?.content;
const base = "https://example.com/og";
const clip = {
  url: "https://example.com/v/a.mp4",
  type: "video/mp4",
  width: 1280,
  height: 720,
};
const creation = (status, video = clip) => ({
  creation: { status, title: "A truck", model: "Aleph 2.0", video },
});
const share = (record) =>
  shareMeta(record, { id: "abcdefgh", origin: "https://example.com" });

test("every page and language has a still and a matching video", () => {
  for (const entry of pages) {
    for (const lang of ["en", "ja", "ko", "fr", "pt-br"]) {
      const tags = pageMeta(entry, { lang, base });
      const still = get(tags, "og:image");
      assert.equal(get(tags, "og:video"), still.replace(".jpg", ".mp4"));
      assert.ok(still.endsWith(`-og-${entry.title[lang] ? lang : "en"}.jpg`));
      assert.ok(tags.every((t) => t.content && !/undefined/.test(t.content)));
    }
  }
});

test("a shared creation uses its own video", () => {
  const tags = share(creation("link"));
  assert.equal(get(tags, "og:video"), clip.url);
  assert.equal(get(tags, "og:type"), "video.other");
  assert.ok(get(tags, "og:image"));
});

test("hidden creations never reveal their video or title", () => {
  for (const status of ["organization", "off", "removed", "review"]) {
    const text = JSON.stringify(share(creation(status)));
    assert.ok(!text.includes(clip.url) && !text.includes("A truck"));
  }
  assert.equal(get(share(null), "og:video"), undefined);
});

test("images, unsafe addresses and gifts have no video", () => {
  const http = { ...clip, url: "http://example.com/a.mp4" };
  assert.equal(get(share(creation("public", null)), "og:video"), undefined);
  assert.equal(get(share(creation("public", http)), "og:video"), undefined);
  const gift = { status: "claimable", credits: 1000, showSender: false };
  const tags = share({ ...creation("public"), gift });
  assert.equal(get(tags, "og:video"), undefined);
});
